# Plan: country-scale authored maps

Execution: each task runs under `poteto-mode`; it picks the playbook
(refactoring for T1-T6, perf for T5-T6, feature for T7 and later).

Status: The map infrastructure and map-specific character artwork are complete through T11b. The T12 Japan pilot is ready for terrain and character review. See [the task list](tasks.md).

## Tech choices

| # | Choice | Why | Alternative rejected |
| --- | --- | --- | --- |
| 1 | **Portable map recipes**: pure JSON geography in `src/mapdefs/<id>.recipe.json`, rasterized at load. Game rules in `src/mapdefs/<id>.ts` (a folder, to avoid clashing with `src/maps.ts`) | Portable, offline at runtime, resolution independent, and deterministic in the worker and browser. The Japan pilot includes a compact sample grid derived from attributed public elevation tiles. JSON carries no code, so the maps survive a change of framework, renderer or engine | PNG heightmaps (binary diffs, hard to review, tied to one resolution); a live elevation tile dependency (adds network and source availability to game setup); recipes as `.ts` (can pull in code and imports, ties maps to TypeScript) |
| 2 | **Fixed stride `STRIDE = 1536`**, `World` gets `width` and `height` | Keeps `cell/xy/dist/neighbors` signatures, so about 140 call sites stay as they are. The stride is already fixed today (padding exists) | Per-world stride (every call site needs a world argument) |
| 3 | **Tiles as Float32** (elevation, fertility, depth) + Uint8 kind: 13 bytes per cell | Halves memory with no precision problem for these ranges. A 1536 x 1280 map is about 26 MB. Measure before packing further | Quantize to Uint8/Uint16 now (changes balance values, no measured need) |
| 4 | **`MapDef` registry** replaces `MAPS`, `TEMPLATES`, `MAP_SIZES` checks | One place for size, seats, flags, pace, zones, sites. Legacy templates become `kind: "procedural"` defs with identical behavior | More `template ===` string checks |
| 5 | **`pace` in `MapDef`** | Today speed scales with `size / 384`, so a bigger map is only a bigger picture. Country maps need longer marches. Legacy defs keep the old formula | Remove the scaling globally (would change legacy balance and break `travel.test.ts`) |
| 6 | **Zone table for weather** (zone shapes live in the recipe; snow, drought and storm biases live in the `.ts` definition, keyed by zone name) | Replaces the 4 x 4 grid and the `"Frost Valley"` check. Legacy maps get a default zone table that reproduces current odds | Mixed season systems per zone (large change, out of scope) |
| 7 | **Pathfinding**: reuse typed buffers across calls first; add a cluster layer only if the T5 benchmark exceeds the route budget | Allocation per call is the clear waste; clustering is only worth its complexity if measured | Build hierarchical A* up front |
| 8 | **Renderer**: reuse existing patch LOD (`indices[level]`), add frustum culling per patch, size camera limits from map extent | Patches are 32 x 32 already; a 1536 x 1280 map has about 1900 of them | New terrain system |
| 10 | **8-direction, corner-safe A\* with octile cost, then line-of-sight straightening** (T5b) | Open ground becomes a straight run instead of a staircase; one diagonal step costs 1.414 steps of time. Region labels stay valid because a diagonal needs both side cells open, so connectivity is unchanged | Rendering-only smoothing (the simulation would still walk the staircase, so times and sight would not match what the player sees); true continuous movement (every system uses cell indices) |
| 11 | **Server-side knowledge per realm, optimistic planning** (T5c): `known` cells reuse the `Explored` code moved to `src/world/`; `route()` takes an optional `known(at)` and treats unknown cells as open | A party heads straight for its goal and reacts only to what it has seen; orders stop leaking fogged terrain; searches over unknown ground are cheap (almost straight), which also helps the long-route cost | Planning on real terrain (current behavior, leaks and looks omniscient); a full D* Lite (more state per party, no gain at these map sizes) |
| 9 | **Bake export** (`npm run bake`): recipe + seed + size -> 16-bit RAW heightmap, 8-bit RAW masks, `bake.json` | An engine-neutral copy of every map, usable by any renderer or engine. Raw files need no image dependency. Any size is allowed, including `2^n + 1` | Only keeping the rasterizer (a new engine would need it rewritten before it could show a map) |

## Data model

Each country map has a geography recipe and a game definition. The definition holds the game rules and selects the artwork.

```jsonc
// src/mapdefs/<id>.recipe.json  (portable, pure data)
{
  "version": 1,
  "id": "akitsu",
  "name": "Akitsu Isles",
  "notes": "Free text about the intended geography, for humans.",
  "aspect": [1024, 1536],          // design size only; every coordinate below is 0..1 per axis
  "seaLevel": 0.32,
  "land":   [ { "points": [[0.12, 0.05], ...] } ],               // closed coastlines
  "ridges": [ { "points": [...], "height": 0.8, "width": 0.03 } ],
  "rivers": [ { "points": [...], "width": 0.004, "fords": [0.4] } ],
  "lakes":  [ { "points": [...] } ],
  "passes": [ [0.52, 0.48] ],
  "biomes": [ { "zone": "north", "forest": 0.6, "rock": 0.2 } ],
  "zones":  [ { "name": "north", "points": [...] } ],             // named regions, shape only
  "sites":      [ { "name": "Harukawa", "at": [0.31, 0.22] } ],   // more than seats allowed
  "objectives": [ { "name": "Capital", "at": [0.50, 0.50], "capital": true } ]
}
```

```ts
// src/mapdefs/akitsu.ts
export default {
  kind: "recipe",
  id: recipe.id,
  recipe, // Validated geography.
  size: { width: 1024, height: 1536 },
  seats: 8,
  climate: "Temperate",
  pace: 1, // Fixed multiplier for the 384-cell map's pace.
  rules: { guns: true, cliffs: true },
  weather: { snow: 0.43 },
  zones, // Named regions with weather probabilities.
  clock: japanPilotClock,
  look: { alpine: false, conifers: 0.19, artProfile: "akitsu" }, // Planned in T11b.
} satisfies MapDef;
```

Recipe rules (enforced by the schema test): keys come from a fixed list; coordinates
are numbers in 0..1; no cell indices, no pixel sizes, no engine constants, no
code. A loader rejects unknown `version` values. Changing the meaning of a field
means a new version and a migration note in ADR 0017.

Rasterizer order: land mask (smoothed polygon distance field) -> ridge heights ->
domain-warped noise detail -> river carving -> optional thermal/hydraulic erosion pass ->
beach and shallows from coast distance -> forest/rock from biome + slope ->
site clearing with a smooth blend instead of a flat disc. Site resource cells
(water, wood, stone, forage) are placed by the same routine the procedural maps use.

Bake output (`.tmp/bake/<id>/` by default): `height16.raw` (little-endian Uint16, row-major,
north row first), `water.raw`, `river.raw`, `forest.raw`, `rock.raw`, `beach.raw`,
`buildable.raw` (Uint8, 0 or 255), and `bake.json` (width, height, seed, seaLevel,
height range, recipe version, sites and objectives in normalized and in pixel coordinates, zones).

## Folder structure (new or changed)

```
src/maps.ts                 legacy constants stay; re-exports registry
src/mapdefs/def.ts             MapDef, Recipe, Zone types
src/mapdefs/index.ts           registry (legacy defs + recipe defs), lookup, lobby list
src/mapdefs/akitsu.recipe.json   portable geography (one per country map)
src/mapdefs/akitsu.ts            seats, flags, pace, zone weather (one per country map)
src/mapdefs/schema.ts            strict recipe validation (also used by the portability test)
scripts/bake.ts                  bake export (npm run bake)
src/world/model.ts          STRIDE, World.width/height, Tiles with Float32
src/world/raster.ts         recipe rasterizer (new); the bake script reuses it
src/world/generate.ts       procedural generator kept; dispatch by def.kind
src/world/route.ts          buffer reuse (+ cluster layer if needed)
src/world/weather.ts        zones, per-def pace
src/world/transfer.ts       pack format with width/height, version byte
web/*                       board, landscape, minimap, panels, main: rectangular
tests/                      recipe.test.ts, bake.test.ts, maps-catalogue.test.ts, rectangular.test.ts, + updates
```

## Artwork by map

Each authored map selects an artwork profile through `MapDef.look.artProfile`. Keep asset paths in a Three.js catalogue under `web/render/three/`. The recipe carries geography. The client uses the profile ID to enable civilian stances and expedition visuals. Only the renderer resolves asset paths. The simulation still derives unit roles and movement from the game rules. Legacy maps default to their current artwork and civilian rendering.

Use the civilian rendering techniques from `villagers.patch` with the current client layers. Port the behavior through `RenderPort`. The client core supplies plain role, stance, and position data. The adapter resolves the active profile, loads glTF assets, and draws people.

- Draw standing and working people with shared, baked poses. Batch visible people by model, material, and pose. Use stable civilian IDs for interpolation and the walking stride. Workers represented by tile counts use stationary, tile-local slots. The snapshot does not track an individual worker between those slots.
- Draw civilian expeditions as loose groups through the existing formation and movement code. Start with the patch's scale of one visible figure per three people and at most ten per group. Verify the budget at both quality settings before changing it.
- Provide civilian and military variants in each profile. Use silhouettes and equipment to distinguish roles, and keep realm colors recognizable. A map with guns can provide a distinct Gunner model. Assign the outfit variant from a stable visual key.
- Load assets for the current profile. Keep a simple figure available while assets load or when a model or animation clip is missing. A late load for a previous map must not change the current scene. Validate animation mappings, retain the correct materials when baking, and release unused GPU resources.
- Record the source and license for every imported model. The patch bundles Barbarian, Mage, and Rogue models and provides a technical reference. The Japan review uses Japan-specific artwork.

T11b implements the shared renderer and proves that two test maps can switch profiles. T12 supplies the first trained-soldier and civilian variants for Akitsu. Later maps can also provide their own buildings, flags, carts, ships, and props under the same profile. Review those additions with each map. Start with these proposed character directions.

| Map | Character direction |
| --- | --- |
| Akitsu Isles | Samurai-inspired troops, mounted soldiers, and villagers in Japanese dress |
| Heptarchy Isles | Medieval knight-inspired troops, local infantry, and rural workers |
| Sea of Isles | Aegean-inspired shield infantry, sailors, and island villagers |
| Middle Kingdoms | Warring-states-inspired infantry, mounted troops, and farming communities |
| Spine Peninsula | Renaissance-inspired city militia and town tradespeople |
| Ember Coast | Vietnamese-inspired infantry, delta farmers, and coastal boat crews |
| The Long Realm | Fictional northern guards and villagers in cold-weather clothing |
| Old Continent | Early gunpowder-inspired infantry, armored riders, and continental villagers |

## Map catalogue (implementation order)

The release contains only the Japan pilot. Retired procedural maps and small recipes are regression fixtures. The Japan pilot uses real geography and place names. Subsequent maps use fictional names and original geography. Sizes are multiples of 32. Seat count never exceeds 8.

| # | Working name | Loose inspiration | Size (w x h) | Seats / sites | Climate | Guns | What it exercises |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **Akitsu Isles** | Warring-states Japan | 1536 x 2304 | 8 / 12 | Temperate, snowy north, mild south | yes | Pilot. Four main islands, Kantō Plain and Tone River, mountain passes and sea lanes, one capital city and seven additional objectives |
| 2 | **Heptarchy Isles** | Early-medieval England | 896 x 1152 | 7 / 9 | Temperate, wet west | no | Smallest recipe. One main island plus a western isle, marshes, a channel, seven rival regions |
| 3 | **Sea of Isles** | Aegean city-state wars | 1024 x 768 | 6 / 10 | Temperate, dry summers | no | Naval play. Two rival peninsulas, a scatter of islands, a long strait, divers and boats |
| 4 | **Middle Kingdoms** | Spring-and-Autumn / Warring-States China | 1280 x 1024 | 8 / 12 | Temperate, cold north-west | no | Two big rivers with fords and bridges, a loess highland, one fortified pass, southern lakes, a central royal city |
| 5 | **Spine Peninsula** | Renaissance Italy | 640 x 1536 | 6 / 10 | Temperate to warm south | yes | Narrow map: one mountain spine, two coasts, two large islands, a northern plain |
| 6 | **Ember Coast** | Medieval Vietnam | 768 x 1792 | 8 / 14 | Tropical, wet/dry | yes | Long S-curve, mountain spine with passes, two deltas, long coast. Tallest map (height 1792) |
| 7 | **The Long Realm** | Original northern-kingdom continent | 768 x 1792 | 8 / 14 | Gradient: heavy snow north to warm south | yes | Zone weather. A cold northern barrier ridge with one pass and a gate, a marshy waist crossed by a causeway to a southern subcontinent, western isles. Original silhouette, no franchise names |
| 8 | **Old Continent** | Europe around 1500 | 1536 x 1280 | 8 / 16 | Temperate, snow in the east and alps | yes | Largest. Inland southern sea, an alpine ridge with cliffs, a channel strait, two long rivers, northern isles, an eastern steppe. Stress test for generation time, routes and rendering |

Per-map notes:

- Every map has a capital for "Hold the Capital" and 5-14 objectives for "Territorial Control".
- Maps with `guns: false` hide the guns workshop product and the Gunner recruit option. The audit is task T8.
- Recipe silhouettes get a smoothing and a small random warp from the seed so no two rooms look pixel-identical, but site cells do not move.

## Japan pilot climate clock

Keep annual aging, residence and visitor checks on the 60-second year. Give the pilot separate settings for season length and regional event lifetime. Start each at 300 seconds of simulation time. Spring, summer, autumn and winter then span 20 campaign years in total. Legacy maps keep their climate schedules.

Allow clear intervals and seed event onset per region. Rain, storms, drought and blizzards can begin during a season. An active event expires at its scheduled end even if the season changes. The next event uses the new season's probabilities. Model a blizzard separately from ordinary snow.

Keep territorial scoring at actual season boundaries for the pilot and review the slower scoring cadence during play. Preserve the existing duration of fever and last-seen contacts when separating the clocks. Check food, water and movement during a sustained event before tuning the two settings.

## Main components and risks

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Fixed stride wastes memory on narrow maps (768 x 1792 uses a 1536 x 1792 array, about 36 MB) | Memory and gzip cost higher than the playable area suggests | Padding is not transferred; measure in T0 and T2; per-world stride stays the fallback if it matters |
| Stride change alters every legacy cell index | Tests with literal indices fail; legacy fingerprints change | Compile-driven refactor in T1; fix literals; note in ADR. No saved games exist |
| Generation time of 2 M cells in a worker, twice (server and browser), plus fingerprint over about 26 MB | Slow lobby; browser may stall | Measure in T0; budget in spec; erosion pass is optional and gated by measured time; hash can be computed incrementally |
| Node and browser disagree on float math in the rasterizer | Fingerprint mismatch, falls back to downloading gzip terrain (about tens of MB) | Use only `+ - * /`, `Math.sqrt`, integer hashes in the rasterizer; avoid `Math.sin/hypot` where possible; test determinism; mismatch path already exists |
| A* on long routes | Server stalls on one slow order | T5 benchmark; buffer reuse; cluster layer if over budget; cap search expansions |
| Rendering 1900 patches plus vegetation | Low frame rate | T6: frustum culling, LOD, check:zoom numbers recorded |
| Long marches starve armies | Country maps unplayable for war | Open question 6; field depots and convoys exist; playtest after map 1 and tune before map 2 |
| Eight players on a huge map | Long quiet period, nothing to fight over early | More sites than seats; many objectives; founding villages already exist; no AI in scope |
| `Game` or UI assumes 8 sites or 5 objectives | Crashes on 12-16 sites | T10 audits `sites` and `objectives` usages (about 25) and adds tests |
| JSON import behaves differently in `tsc`, `tsx` tests, the esbuild server and worker bundles, and Vite | A recipe works in one runtime and fails in another | T7 proves all four (adds `resolveJsonModule` to `tsconfig.json` if needed); fall back to reading JSON text and `JSON.parse` behind the same schema check |
| Recipe fields creep toward engine concepts over time | Portability erodes silently | Strict schema test (spec done-when 9) fails on any unknown key or non-normalized coordinate |
| Diagonal and straightened paths shorten marches on legacy maps | Balance shift, `travel.test.ts` thresholds, recorded route hashes change | Done on purpose (spec A7); re-record the hashes and re-measure durations in the T5b result; speeds are not retuned unless the owner asks |
| Code assumes consecutive path cells are 4-adjacent (convoys, ports, walls, glide) | Subtle bugs on diagonal steps | T5b audits every user of `path`, `dist(a, b) === 1` and `neighbors()`; tests cover diagonal steps |
| Replanning every tick is costly for many parties | Server tick stalls | Recheck the remaining path when realm knowledge grows and replan if a crossing closes. A blocked next step also triggers a replan. |
| Knowledge memory and update cost | About 2 MB per realm on 1536 x 1280, update per moving source | Update only sources that moved; measure in T5c |
| Handwritten coordinates look poor on first try | "Ugly" again | Pilot map first with a screenshot review loop; keep recipe format simple to tune; owner approves look before maps 2-8 |

## ADRs to write (real alternatives chosen)

- 0017 Portable JSON map recipes plus a `.ts` game definition, with a bake export, instead of bitmaps, external elevation data or `.ts` recipes. Records the recipe format, versioning and migration rule, the determinism rule, and how another engine would consume `bake.json`.
- 0018 Fixed stride with rectangular worlds.
- 0019 Pace decoupled from map size.
- 0020 Marches move in straight runs on an 8-direction grid.
- 0021 Marches plan over what the realm has seen (server-side knowledge).

## Docs to update at the end

`docs/architecture.md` (Terrain and rendering, Limits), `docs/rules.md`
(Climate and terrain table, map flags, seats), `README.md` (map list, size
note, check commands, `npm run bake` usage in two lines). Delete `.tmp/country-maps/`.
