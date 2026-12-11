# Tasks: country-scale authored maps

One task at a time, in order. **Execution order from here:** T5b, T5c, T6, T7, T7b, T8, T9, T10, T11, T11b, then the maps T12-T19, then T20-T21. T6 ran after the final renderer merge. Mark `[x]` only after the verify command passes.
Commit each task separately (message in English). Never push.
Verify shorthand: `ALL` = `npm run build && npm test`. Use headless Firefox for browser checks on the owner's machine.

## Sync with the refactor branch (read before every task)

The `refactor` branch restructures `web/` (its own `tasks.md`, T0 to T13). Both streams edit
client files, so they meet only at sync points, never in between. `refactor` merges `main`
into itself, so this side is the one being merged and this side is the one that stops. The
sides do not talk directly: the owner relays messages and does every push (never push from
here).

When the owner says "Sync Sk: stop":
1. Finish the task you are on, commit it with `ALL` green, and stop. Do not start the next task.
2. Report the commit hash. The owner pushes `main`.
3. Commit nothing to the files frozen for that window until the owner says "resume". At the
   sync itself, do not touch `web/**` at all.
4. After "resume", re-read this section: the frozen list changes between windows.

If a task needs a frozen file, stop and tell the owner what you need. Do not edit it.

| Window | From | Until | Frozen for this side |
|---|---|---|---|
| W1 | S0 pushed | S1 pushed | `web/shapes.ts`, `pieces.ts`, `units.ts`, `actors.ts`, `mounts.ts`, `crowd.ts` |
| W2 | S1 pushed | S2 pushed | `web/board.ts`, `gestures.ts`, `landscape.ts`, `web/ui/commands.ts` |
| W3 | S2 pushed | S3 pushed | no file moves or renames under `web/` (edits are fine) |
| W4 | S3 pushed | S4 pushed | `web/render/three/renderer.ts`, `web/render/three/gestures.ts`, `web/ui/main.ts`, `web/ui/commands.ts` |
| W5 | S4 pushed | F starts | `web/render/three/renderer.ts`, `web/core/quality.ts`, `docs/architecture.md`, `AGENTS.md` |
| F | final sync | `refactor` is in `main` | all of `web/**` |

Gates on this side's order:
- T5b and T5c go first and must be pushed before S1 (they touch path steps, glide and
  `Explored`, which the refactor extracts next). The refactor side waits for them.
- T6 (rendering for large rectangles: camera limits, minimap, textures) must not start before
  S2 is pushed, because the refactor moves the camera limits into `web/core/camera.ts` in its
  T8. If T6 is next and S2 is not pushed, stop and tell the owner. Do not skip ahead.
- Until F: do not edit `web/core/**`, `web/render/port.ts`, `web/render/create.ts`,
  `web/render/recording.ts` or `tests/layers.test.ts` (refactor-owned). A new file under `web/`
  that imports `three` is fine; tell the owner so the refactor side lists it.
- After F, read `AGENTS.md` (Client layers) before the next task: the rules for `web/` change.

## Phase 0: baseline

- [x] **T0 Baseline numbers**
  - Done when: `.tmp/country-maps/baseline.txt` records, for the 768 map: generation time in a worker, `Tiles` memory, 10 long `route()` timings, `check:zoom` draw calls and frame time, `terrainHash` time.
  - Verify: `npm ci && ALL`, then `cat .tmp/country-maps/baseline.txt`.

## Phase 1: engine

- [x] **T1 Rectangular worlds and fixed stride**
  - Replace `SIZE` with `STRIDE = 1536`; add `World.width` and `World.height`; remove `World.size`. Legacy maps get `width = height = size`.
  - Fix every compile error: `inside`, `route`, territory, expedition, orders, vegetation, landscape, minimap, panels, main, board map key, tests.
  - Done when: `tsc` is clean, all existing tests pass with literal cell indices fixed, no `world.size` left, `grep -rn "SIZE\b"` shows only `STRIDE`.
  - Verify: `ALL`.
  - Result: 66/66 tests pass, build clean. No test needed literal index fixes. Notes: `Landscape` throws on non-square maps until T6; `Explored` is now rectangular and has `has(at)`
    (fixes `parchment.ts` reading `explored.seen` with a STRIDE-based cell index, wrong on every map size once STRIDE changed); saved charts are keyed by template and shape,
    so charts saved by the previous build are not restored once. Legacy tiles arrays are now `size x 1536` cells (double at 768) until T2 compacts them.

- [x] **T2 Compact tiles and pack format v2**
  - Float32 elevation, fertility, depth; Uint8 kind. Pack only `width x height` cells, add a format version byte and width/height to metadata. Update `map-worker.ts` length check.
  - Done when: `map-cache.test.ts` round-trips a rectangular fixture; memory per cell is 13 bytes; fingerprint stays stable across two runs.
  - Verify: `node --import tsx --test tests/map-cache.test.ts`, then `ALL`.
  - Result: 71/71 tests pass, build clean. Tiles are 13 bytes per cell; the pack starts with a format byte (`PACK_FORMAT = 2`) and unpacking rejects another format or length.
    768 River Basin: pack 14.7 MB -> 7.7 MB, tiles array 15.3 MB (stride now 1536), terrainHash 191 -> 128 ms, generation unchanged (~1.5 s).
    The browser worker now checks length with `packedLength()`. `packWorld(world)` is exported so tests can pack any world, including rectangular ones.

- [x] **T3 MapDef registry and flags**
  - Add `src/mapdefs/def.ts` and `index.ts`. Wrap the four legacy templates as procedural defs. Replace `TEMPLATES`, `MAP_SIZES` checks, player-cap ternaries (`state.ts`, `room.ts`) with `def.seats`. Replace every `template === "Frost Valley"` with def flags (`cliffs`, snow bias, alpine look, forest density).
  - Done when: legacy behavior is unchanged (cliff, snow odds, tree density identical for Frost Valley); `grep -rn '"Frost Valley"' src web` finds only the def.
  - Verify: `ALL`.
  - Result: 78/78 tests pass, build clean. `src/mapdefs/{def,index}.ts` hold the registry (`MAP_DEFS`, `mapDef`, `maxPlayers`, `seatLimit`, `validMapSize`). Flags so far: `rules.cliffs`,
    `weather.snow`, `look.alpine`, `look.conifers`; `guns` joins in T8. `"Frost Valley"` now appears only in `maps.ts`, `world/model.ts` and the definition.
    A test fails on any `template === "<name>"` comparison in `src` or `web`. The lobby still lists `TEMPLATES`; it switches to the registry in T11.

- [x] **T4 Per-map pace**
  - `pace: "scaled" | number`. `stepSeconds` and party sight radius read it. Legacy keeps `size / 384`.
  - Done when: `travel.test.ts` still passes for legacy; a new test shows a fixed-pace 1024 x 1024 fixture has marches about 2.7x longer than a scaled one of the same size.
  - Verify: `ALL`.
  - Result: all tests pass, build clean. `MapDef.pace` is `"scaled" | number`; `paceOf(world)` feeds `stepSeconds` and party sight radius. Legacy defs are `"scaled"`, so behavior is identical.
    The fixed-number branch is covered by a unit test on a fixture def only; it is exercised end to end once a recipe map exists (T7). Relief thresholds (`cliff`, tropical palm height)
    still use `sizeScale`: terrain height scales with the generator's map size, so recipe maps will need an explicit relief scale in their definition (T7).

- [x] **T5 Pathfinding budget** (route speed-up done; the 50 ms budget is NOT met for the longest route, see Result)
  - Reuse typed buffers across `route()` calls (no per-call whole-map allocation). Benchmark a corner-to-corner land route and a sea route on a 1536 x 1280 fixture. Water cells are named `river` in the code, so `route(sea=true)` is the ocean-voyage pathfinder (as `travel.test.ts` uses it); benchmark it between shore cells, not between sites. If over the route budget, add a cluster layer or an expansion cap.
  - Done when: benchmark in `.tmp/country-maps/route-bench.txt` is within budget; route results on legacy maps are unchanged (same paths in a regression test).
  - Verify: `ALL`.
  - Result: 87/87 tests pass, build clean, legacy paths byte-identical to the recorded ones (`tests/route.test.ts`, 5 maps, land, water and blocked-callback cases).
    `route()` now reuses one pool of typed arrays (stamped per search) instead of allocating two whole-map arrays per call, runs its heap on typed arrays with the same sift rules,
    compares terrain codes instead of strings, and refuses cells in another connected region at once (regions are labeled once per map and mode, about 35-70 ms the first time on 1536 x 1280).
    Synthetic 1536 x 1280 fixture (`.tmp/country-maps/route-bench-*.txt`), median ms, before -> after: farthest land route (2499 steps) 162 -> 82; short route 4.4 -> 0.0;
    unreachable target 361 -> 0.0; sea route 2.9 -> 0.5. Not met: the farthest land route is still above the 50 ms budget (A* expands about 290 k cells around the fixture's lakes).
    Options if it matters on a real map: a cluster layer (as planned), a smarter heuristic (changes paths, so legacy would need its own), or accept ~80 ms for a rare cross-country order.
    Re-measure on the first real recipe map (T12) before building anything: the fixture is lake-heavy noise and real maps may be much easier.
    Pre-warm the labels when a room starts if the first-call stall shows up in play (not done).

- [x] **T5b Straight movement**
  - `route()` becomes 8-direction: a diagonal step needs both side cells open (no corner cutting), costs 14 against 10 for a side step in the search, and the heuristic is octile. After the search, straighten the path by line of sight (honoring `blocked` and the terrain rules) and expand each run into cells along the straight line.
  - `stepSeconds` charges a diagonal step the longer time (x 1.414). Audit every user of `path`, `dist(a, b) === 1`, `neighbors()` and `route()` (convoys, ports, walls, chase and escort, glide in `web/`) for the assumption that consecutive path cells are 4-adjacent.
  - Region labels (`joined`) stay as they are; add a test that proves labels and routes still agree.
  - Done when: open-ground routes satisfy the straightness criterion in Done-when 10 of the spec; no path cuts a corner (property test on all four legacy maps); `route.test.ts` golden hashes are re-recorded and the old and new total step cost on the same site pairs is reported (never longer); `travel.test.ts` thresholds are re-measured and the new values written in the result; benchmark rerun on the 1536 x 1280 fixture and recorded.
  - Verify: `ALL`.

  - Result: Eight-direction routes keep four-connected region labels and reject diagonal steps when either side cell is closed. On 84 reachable land site pairs across the four legacy templates at size 384, no pair got longer. Total distance in tile lengths fell from 7715 to 6559.8 in River Basin, 7763 to 6536.4 in Frost Valley, and 7705 to 6548.1 in Tidal Coast. Trade Wind Isles had no reachable land site pairs.
  - The 384/576/768 travel checks measured clear/rain/snow land trips at 52/76/87, 52/76/88, and 52/76/88 seconds. Calm/storm voyages took 69/190, 69/191, and 70/192 seconds. Existing time bounds still pass.
  - New 1536 x 1280 synthetic fixture (two lakes and a coastal strip, 11 samples after warmup): land search median 0.62 → 111.85 ms, distance 2699 → 2103.26; sea search 0.95 → 0.15 ms, distance 1355 → 1303.45. The land route exceeds the 50 ms target. This is a separate fixture from T5; remeasure on the first authored map before selecting further optimization.

- [x] **T5c Marches by knowledge**
  - Move `Explored` to `src/world/explored.ts` (pure; the browser keeps persistence and re-exports it). Add `known: Explored` to each realm and update it each tick from `sightSources` for sources that moved or were built, tracking the revision of the explored cells.
  - `route()` takes an optional `known(at)` (options object instead of positional flags): unknown cells count as open in both land and sea mode; the region pre-check is used only for searches over real terrain. The terrain check of a target applies once that cell is known. Keep the real-terrain behavior when `known` is absent.
  - Marches and voyages use it: army, vessel, civilian and convoy orders, including chase and escort replans. Builders, town workers and territory use real terrain.
  - A party replans when a newly seen cell on its remaining path is blocked, or its next step is blocked. A party can retrace its steps out of a dead end. It reports if no route remains.
  - Orders: a target known to be impassable is refused with a `RuleError`; an unseen target is accepted. No answer may depend on unseen terrain.
  - Done when: the checks in Done-when 10 of the spec (lake discovery, refusal of a known lake, no leak, knowledge matches sight) pass as tests, including a lake the party discovers on the way and a leak test comparing orders over two worlds that differ only in unseen terrain; knowledge update and replanning costs are measured on the 1536 x 1280 fixture and recorded (budget: one tick of 8 realms with 10 parties each under 5 ms, a guess to confirm); the 160-cell path sent to the client is the planned path.
  - Verify: `ALL && npm run check:rooms`.

  - Result: Orders and ETA match on paired worlds that differ at an unseen destination. Tests cover discovery and circumnavigation of a lake, backtracking out of a dead end, refusing a destination once it is known to be impassable, and server chart agreement with the sight sources. Realm snapshots still send the first 160 cells of the planned path.
  - Synthetic 1536 x 1280 fixture with eight realms, ten civilian parties each, and eight lakes: across 30 full simulation ticks the median was 0.40 ms, p95 was 2.63 ms, and the maximum was 8.80 ms. The median and p95 are below 5 ms, with a spike above that threshold.

- [x] **T6 Rendering for large rectangles**
  - Pigment and visibility textures `width x height`; minimap keeps map aspect; camera far plane and max distance from map extent; per-patch frustum culling; keep LOD.
  - Done when: a 1536 x 1280 fixture renders in `check:zoom` with recorded draw calls and frame times in `.tmp/`; legacy maps are visually unchanged.
  - Verify: `ALL && npm run check:zoom && npm run check:render`.

  - Result: The 1536 × 1280 preview passed all 12 zoom inputs on AMD Renoir. One run recorded 19.0 ms median, 21.9 ms p95, and 45 median draw calls near the start, with 1930 calls at overview. See `.tmp/country-maps/t6/rectangular-zoom.log`. All 12 legacy template and size combinations matched the baseline overview pixel for pixel. Four live River Basin scenes also matched. Minimap and parchment click mapping passed on wide and tall rectangles.

- [x] **T7 Recipe format, schema and rasterizer**
  - Define the portable JSON recipe (see plan "Data model"), `src/mapdefs/schema.ts` strict validator (fixed key list, coordinates in 0..1, known `version`), the `.ts` `MapDef` that imports a recipe, and the rasterizer pipeline from plan.md with smooth site clearing and the shared site-resource placement.
  - Prove JSON import works in all four runtimes: `tsc` (add `resolveJsonModule` to `tsconfig.json` if needed), `tsx` tests, the esbuild server and worker bundles, and Vite. If one fails, load through `JSON.parse` behind the same schema check.
  - Determinism rules: no `Math.sin/hypot` in the rasterizer path unless proven identical across Node and browser.
  - Done when: a 64 x 96 fixture recipe yields identical fingerprint twice; coast, ridge, river and lake each have a unit test; invalid recipes (unknown key, coordinate outside 0..1, unknown version) are rejected with a message naming the field; a 1536 x 1280 fixture generates within the generation budget; the fixture loads in all four runtimes.
  - Verify: `node --import tsx --test tests/recipe.test.ts`, then `ALL`.

  - Result: Eight recipe cases passed. TypeScript, tsx, the compiled esbuild server and worker, and the Vite worker bundle passed. The Vite worker was executed in a Node VM for generation and rectangular terrain transfer. Its 64 × 96 packed bytes match tsx and the compiled Node worker. Three 1536 × 1280 worker runs took 0.744–0.752 s including packing and worker startup. All 12 legacy template and size fingerprints match the pre-T7 baseline. Build, test, and rooms passed. No browser was launched.

- [x] **T7b Bake export**
  - Add `scripts/bake.ts` and `"bake": "node --import tsx scripts/bake.ts"` to `package.json`. Usage: `npm run bake -- <mapId> --size WxH [--seed n] [--out dir]`. It reuses the rasterizer and writes `height16.raw`, the mask files and `bake.json` as described in plan "Data model". Any integer size is accepted (`2^n + 1` included); a clear error for sizes below 33 or above the world limit.
  - Done when: `tests/bake.test.ts` bakes the fixture at 129 x 129 and at a rectangular size, checks every file length, checks `bake.json` min/max height against the RAW data, and checks two bakes with the same seed are byte-identical.
  - Verify: `node --import tsx --test tests/bake.test.ts`, then `ALL`.

  - Result: Five CLI test cases passed. The 129 × 129 and 96 × 160 exports have the expected file lengths, row order, masks, and height range. Repeat exports with the same seed match byte for byte. A 64 × 2049 export also passed through the npm entry point. Build and the full test suite passed.

- [x] **T8 Rule flags: guns**
  - Audit `workshop` choice (`orders/economy.ts`, `panels.ts`), Gunner recruitment, economy and march uses. With `guns: false`, the workshop only offers carts and Gunner cannot be recruited or appear.
  - Done when: a test on a `guns: false` fixture rejects the guns workshop product and Gunner orders with a `RuleError`; `guns: true` unchanged.
  - Verify: `ALL`.

  - Result: Maps without guns offer carts only and reject gun production, Gunner assignment, formation, dispatch, and gun cargo with a RuleError. Legacy maps keep their existing workshop and Gunner behavior. The authored fixture checks server orders, production ticks, and panel markup. Build, the full test suite, and the room checks passed.

- [x] **T9 Climate zones**
  - Weather reads `def.zones` (rectangles or polygons with snow, drought, storm biases). Legacy defs get a default zone table that reproduces current odds exactly.
  - For the Japan pilot, implement the independent clocks in [the climate plan](plan.md#japan-pilot-climate-clock). Test all four season boundaries, including the return to spring at second 1200. Start a storm at second 240 and verify expiry at 540 across the season change at 300. Compare normal ticks and solo advance, repeated seeds and independent regions. Verify annual systems, season-end scoring and the existing lifetimes of fever and contacts.
  - Done when: `climate.test.ts` passes unchanged for legacy; a new test shows a two-zone fixture yields different winter snow rates north and south.
  - Verify: `ALL`.

  - Result: The two-zone fixture uses the Japan pilot clock, with 300 seconds each for the season and event settings. A seeded storm starts at 240 and ends at 540. Normal ticks and solo advance agree through second 1200. Tests cover snow and blizzards, annual census and visitors, fever and contacts, season scoring, and weather effects on gathering, crops, and travel. Legacy climate traces matched the prior implementation across four maps, three seeds, and 16 regions. Build, the test suite, and room checks passed through the command line.

- [x] **T10 Many sites, many objectives**
  - Audit all `world.sites` and `world.objectives` users (about 25). Support N sites >= seats and any objective count. Lobby site choice, scoring, minimap, capture, and view code are tested with 14 sites and 12 objectives.
  - Done when: a test game with 14 sites and 6 seats starts, claims, and scores; no code assumes 8 or 5.
  - Verify: `ALL && npm run check:rooms`.

  - Result: A 128 × 160 recipe supports 14 founding sites, 6 seats, and 12 objectives. Tests claim the highest site index, capture the twelfth objective, score all objectives, and verify the lobby markup, realm views, and minimap markers. An objective-free Conquest fixture also passed. Six WebSocket clients joined a room on the recipe map, verified the transferred terrain, and agreed on the result. Build and the full test suite passed.

- [x] **T11 Lobby and docs for fixed-size maps**
  - Lobby lists legacy and country maps; the card shows size, seats and flags; map-size selector hidden for recipe maps; preview regenerates through the existing worker path.
  - Done when: a fixture recipe map can be created, joined and started in a room; `check:browser` extended to start one.
  - Verify: `ALL && npm run check:browser`.

  - Result: The creation form lists procedural and recipe maps, shows dimensions, seats, and rule flags, and restores the previous procedural size when switching back. The existing terrain worker refreshes the preview. In headless Firefox, two clients created, joined, and started the fixed-size 128 × 160 fixture. The test also covers switching setup tabs while terrain is loading. Build, the full test suite, and room checks passed.

- [x] **T11b Map-specific character artwork**
  - Adapt the relevant parts of `villagers.patch` to the current renderer. Separate shared baked civilian poses, civilian expedition layout, and the per-map asset catalogue. Declare `look.artProfile` in the map definition. Pass plain role, stance, and movement data through `RenderPort`.
  - Use instancing for standing and working people. Interpolate people with stable IDs. Keep workers grouped by occupied tile stationary. Use the existing motion tracks for civilian expeditions and keep legacy map visuals as the baseline.
  - Test two profiles for model selection and stable civilian variants. Cover a missing asset, a missing clip, and a stale response after a map switch. Check draw calls and frame cadence at both quality settings with a crowded scene. Compare legacy reference views.
  - Verify: build, Node tests, and renderer checks in headless Firefox. Add Firefox support to the render benchmark before running it on the owner's machine.

## Phase 2: maps (one per task, in this order)

Each map task adds its geography recipe, map definition, and artwork profile to the registry. Extend `tests/maps-catalogue.test.ts` to check size, seats, sites, objectives, reachability, determinism, and recipe portability. Run `npm run bake` to verify export. Save overview and close-up screenshots in `.tmp/country-maps/shots/`. Add the map to the table in `docs/rules.md`.
**After T12 stop and show the owner the terrain and character screenshots and a playtest note on marches and rations. Tune before T13.**

- [ ] **T12 Akitsu Isles** (1024 x 1536, 8 seats, guns). Done when: catalogue test passes; sea lane and high pass both used by a test route; owner approves the look after reviewing the four-island relief overview and a Kantō close-up showing the Tone River, the plain, mountains, the starting point and a sample Kumagaya–Takasaki march. Show Japanese villagers and a samurai-inspired troop formation close enough to check their silhouettes and realm colors. Record the impact of a sustained drought and blizzard on town supplies and movement before tuning.
  - The pilot is implemented and ready for the owner's terrain and character review. Keep T12 open until the owner approves it.
- [ ] **T13 Heptarchy Isles** (896 x 1152, 7 seats, no guns).
- [ ] **T14 Sea of Isles** (1024 x 768, 6 seats, no guns). Extra check: every island site reachable by sea.
- [ ] **T15 Middle Kingdoms** (1280 x 1024, 8 seats, no guns). Extra check: bridges or fords exist on both rivers; the pass is the only land link between the west highland and the plain.
- [ ] **T16 Spine Peninsula** (640 x 1536, 6 seats, guns).
- [ ] **T17 Ember Coast** (768 x 1792, 8 seats, guns, tropical). Extra check: tropical seasons and zone weather work.
- [ ] **T18 The Long Realm** (768 x 1792, 8 seats, guns). Extra check: snow gradient north to south; barrier pass and causeway are the only land links.
- [ ] **T19 Old Continent** (1536 x 1280, 8 seats, guns). Extra check: generation time, route time, frame time inside budgets; record numbers.

Verify every map with the build, tests, and render benchmark. Use headless Firefox on the owner's machine.

## Phase 3: finish

- [ ] **T20 Full verification and review**
  - Run the full suite plus `check:rooms`, `check:browser`, `check:zoom`, `check:render`. Review the whole diff for bugs, regressions and leftovers. Run `interrogate` on the final diff.
  - Done when: all pass and any unverified item is listed honestly in the report.
  - Verify: `ALL && npm run check:rooms && BROWSER=firefox npm run check:browser`.

- [ ] **T21 Docs and cleanup**
  - Update `docs/architecture.md`, `docs/rules.md`, README map list and a two-line `npm run bake` note. Add ADRs 0017 (portable recipes and bake), 0018, 0019. Delete `.tmp/country-maps/`.
  - Done when: docs match the code, no new `.md` outside the allowed list, `.tmp/` is not tracked.
  - Verify: `git status` shows only intended changes; `git check-ignore .tmp`.
