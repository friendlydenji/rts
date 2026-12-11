# Spec: country-scale authored maps

## Goal

Add large, good-looking, non-square maps the size of a country or region
(feudal Japan, warring-states China, an Aegean-style sea, a continental
Europe, and more). Each map is authored data, not noise. Existing maps keep
working. Maps are added one at a time.

## Context (verified in the repo)

- `src/world/model.ts`: `SIZE = 768` is a fixed row stride. `MAP_SIZES = [384, 576, 768]`, always square.
  `Tiles` stores 1 Uint8 + 3 Float64 per cell (25 bytes). `cell/xy/dist/neighbors` take no world argument (about 140 call sites).
- `src/world/generate.ts`: all four templates are value noise plus a sine river, a lake formula or ellipse islands.
  Each founding site flattens a disc of radius about 12 cells. Sites come from `FOUNDING_SITES` (8, in a 28x28 grid); objectives are hard-coded.
- `src/world/weather.ts`: `stepSeconds` multiplies speed by `size / 384`, so crossing a map takes about the same time at every size.
  `tests/travel.test.ts` asserts land marches of 1-2 years and sea voyages of 3-4 years at every size.
  Weather regions are a 4x4 grid over `size`. Snow chance is special-cased on `template === "Frost Valley"`.
- Other `template === "Frost Valley"` special cases: `src/settlement.ts` (`cliff`), `web/landscape.ts`, `web/vegetation.ts`.
- Player cap is derived from `mapSize` (2 / 4 / 8) in `src/sim/state.ts` and `src/net/room.ts`. No AI opponents exist.
- `route()` (A*, 4-connected, Manhattan) never moves diagonally, so marches draw staircases and L-shapes. It allocates an `Int32Array` and a `Uint32Array` of the whole map on every call.
- Server and browser each generate terrain in a worker and compare fingerprints. On mismatch the server sends gzip terrain.
- `web/board.ts`: camera far plane and max distance are 3500. The minimap and pigment/visibility textures assume a square.
- Gunners and guns are first-class (`Gunner` job, `workshop: "guns" | "carts"`), so the game is set in a late-medieval / early-gunpowder era.
- Marches are planned by `findPath` over the real terrain at order time (`expedition.ts`, `military.ts`, `march.ts`). The server keeps no record of what a realm has seen; `Explored` exists only in the browser.
  An order toward unseen water answers "no traversable route" at once, which leaks fogged terrain, and the first 160 path cells are sent to the client and drawn.
- One real minute is one game year. Campaigns last 80-200 years.

## Users

2-8 players in a room, plus Solo Dev Test. The developer implements the maps one by one.

## Expected behavior

1. The lobby lists legacy maps and country maps. A country map shows its size, seat count and rule flags. Fixed-size maps hide the map-size selector.
2. A country map has two parts. The **recipe** is a portable `.json` file of pure geography: coastlines, ridges, rivers, lakes, named climate zones, sites, objectives,
   all in normalized 0..1 coordinates, plus a `version` and free-text `notes`. The **game definition** is a small `.ts` file next to it with seats, rule flags,
   pace and zone weather biases. A deterministic rasterizer turns a recipe plus the seed into terrain. The seed changes only fine detail, never the layout.
3. Maps may be rectangular. The board, minimap, camera limits, weather regions and lobby preview all handle width != height.
4. Movement pace is a per-map value. Legacy maps keep today's `size / 384` behavior. Country maps use a fixed pace, so a larger map means longer marches.
5. A map can have more founding sites than seats. Players choose among them. A map can have any number of objectives.
6. Each map carries rule flags (at least: guns allowed or not, cliff terrain, snow bias, summer drought bias). Hard-coded `"Frost Valley"` checks go away.
7. Climate varies by zone within one map. The Japan pilot uses four temperate seasons. Campaign years, seasons and regional weather events have independent clocks. At normal speed a year takes one minute. The pilot starts with five minutes per season and five minutes per event, independently tunable. An event may start mid-season and continue into the next. Tropical maps retain their wet/dry cycle.
8. Maps look authored: coherent coastlines, ridge lines, rivers that run from high ground to the sea, no flat discs around sites.
9. `npm run bake -- <mapId> --size <W>x<H> [--seed <n>] [--out <dir>]` exports a map without starting the game: a 16-bit little-endian RAW heightmap,
   8-bit RAW mask layers (water, river, forest, rock, beach, buildable), and `bake.json` (size, seed, sea level, height range, sites, objectives, zones, recipe version).
   Each axis accepts integers from 33 up to the engine index limits, including `2^n + 1` sizes that fit. The fixed stride caps width at 1536, so a 2049-cell axis is supported as height. The default output folder is `.tmp/bake/<mapId>/`.
10. **Marches plan by what the realm knows.** The server keeps the set of cells each realm has seen. A march or voyage is planned over known cells with their real terrain and
    unknown cells assumed open, so a party heads straight for its goal and finds its way around an obstacle only once it has seen it. A target already known to be impassable is refused;
    an unseen target is accepted. The party follows a detour when it discovers an obstacle and can backtrack out of a dead end. If the known terrain rules out every approach, the party stops and reports that no route remains. Orders never reveal unseen terrain through their answer.
11. **Marches go in straight lines.** Paths may step diagonally (never cutting a corner), a diagonal step costs the longer time, and paths are straightened so a march in open ground is one straight run.

12. Each authored map selects a distinctive artwork profile for its civilian and military roles. Akitsu uses Japanese villagers and samurai-inspired troops. The medieval map uses knight-inspired troops and its own civilian dress. The game keeps its movement, rules, and unit data across artwork profiles.

## Constraints

- **Portability.** A recipe contains no cell indices, no engine constants, no code and no TypeScript. Only normalized coordinates, names, numbers and text.
  It carries a `version` field, and a loader rejects unknown versions. Game rules live in the `.ts` definition, never in the recipe.
- A bake script exports any recipe to engine-neutral files (see Expected behavior 9) so the maps survive a change of engine or renderer.

- Use real Japanese geography and place names for the first review map. Use original shapes for every subsequent map, without tracing existing maps.
  Subsequent maps use fictional names. No franchise names or terms. Real history and geography are loose inspiration only.
- The server stays authoritative. The browser keeps importing only pure shared logic from `src/world`, `src/maps.ts`, `src/settlement.ts`.
- Never mutate cached terrain (rooms share it).
- Players see only `RuleError` text.
- Balance numbers live in code constants. `docs/rules.md` points to them.
- Docs policy in `AGENTS.md` applies. No new `.md` outside the allowed list.

## Out of scope

- AI opponents, neutral NPC factions, a strategic or province layer, more than 8 seats.
- Importing elevation datasets or bitmaps into the game at runtime. The offline Japan preview may use geographic data. The bake script only exports; nothing imports bitmaps.
- Writing any importer for another engine (Unity or otherwise).
- Mixed temperate and tropical season systems inside one map.
- Rewriting combat, economy or population rules, other than the flag-gated guns rule and the marching rules in behaviors 10 and 11.
- Pushing, opening PRs, or deploying.

## Done when

1. `npm run build` and `npm test` pass, and `npm run check:rooms` passes against a running server.
2. All four legacy maps still generate, play and pass their tests. Their cell indices and fingerprints change because the stride changes; no test depends on the old values.
3. For each country map, an automated test proves:
   - every site and objective is on walkable land (or a port for island maps);
   - every site can reach every other site by land route or by sea route as intended by the recipe;
   - the same seed gives the same fingerprint, and a different seed keeps the same site and objective cells;
   - width, height and seat count match the catalogue in `plan.md`.
4. A 1536 x 1280 map generates in a worker within the generation budget, and its longest long-route search is within the route budget (see Assumptions for the numbers).
5. `npm run check:zoom` and `npm run check:render` run on a country map and report draw calls and frame times in `.tmp/`.
6. Lobby, board and minimap work with a rectangular map in a real browser run (`check:browser` extended to one country map).
7. Screenshots of each finished map (overview and close-up) exist in `.tmp/country-maps/shots/` for the owner's visual review. Beauty is judged by the owner, not by a test.
8. Bake works: a test bakes a fixture recipe at 129 x 129 and at a rectangular size, checks file lengths, that the height range and sea level in `bake.json` match the RAW data,
   and that baking twice with the same seed produces identical bytes.
9. Portability holds: a test loads every recipe `.json` with a strict schema check and fails on any key outside the allowed list, on any integer coordinate that looks like a cell index, and on any value outside 0..1 for coordinates.
10. Marches and movement:
   - an open-ground march is one straight run: its length is within one step of the larger of the two coordinate differences and no cell is more than one cell off the straight line;
   - no path cuts a corner between two closed cells;
   - a march toward a lake the realm has not seen is accepted, walks, and replans around the lake once it is seen; the same order toward a lake the realm has seen is refused;
   - the answer to an order is identical whether the unseen terrain beyond the sight radius is land or water (no leak), except where the target itself is known;
   - the server knowledge of a realm matches what its sight sources have covered, and a party's sight of 6 cells reveals exactly the diamond the client chart shows.
11. Docs match the code: `docs/architecture.md`, `docs/rules.md` (map table and flags), README map list, and ADRs for the decisions in `plan.md`.

12. Two authored maps render different character models for the same role. Tests check profile switches, loading fallbacks, stable civilian movement, and both render quality settings. The owner reviews the Akitsu characters together with the terrain and sample march.

## Assumptions

- A1. A fixed stride of 1536 (the widest map) is acceptable. Narrower and legacy maps carry unused padding.
- A2. Hand-written recipes are an acceptable way to get good-looking maps without external data.
- A3. Budgets, to be confirmed in Open questions: generation <= 5 s per map in a worker on the developer machine; one cross-map route <= 50 ms;
  steady 30 fps on the developer machine's GPU at default zoom.
- A4. Pace for country maps is the 384-map pace (8.2 land cells per second, 5.5 sea), unscaled. Corner-to-corner on the largest map is then roughly 4-8 game years depending on terrain and weather. Needs a playtest.
- A7. The knowledge rules in behavior 10 and the movement in behavior 11 apply to every map, legacy ones included. Marches get shorter by up to about a quarter on legacy maps; `travel.test.ts` thresholds are re-measured and stated in the task result.
- A8. The first implementation uses the existing sight diamonds. Armies, vessels, civilian expeditions and convoys plan with realm knowledge. Builders and town workers use real terrain. Visibility by day, night and weather is a separate design item.
- A9. A party can keep exploring alternatives while a route through known or unexplored terrain exists.
- A5. `Game` and the sim need no changes for more than 8 sites, because sites are indexed arrays. To be verified in task T10.
- A6. Unity's Terrain heightmap import wants `2^n + 1` sizes and 16-bit RAW. This is from memory and is not verified; verify against Unity docs when a migration is real. The bake script accepts any size, so it stays correct either way.

## Open questions

1. Stride: fixed 1536 (small diff, some padding) or per-world stride (cleaner, touches about 140 call sites)? Plan recommends fixed.
2. Resolved: recipes are portable JSON (geography only) plus a `.ts` game definition, with a bake export. Bitmap import stays out of scope.
3. Resolved: use real place names for the Japan pilot and fictional names for subsequent maps.
4. Confirm the budgets in A3 and the target machine for the 30 fps goal.
5. Confirm pace (A4), or choose a target corner-to-corner time in game years.
6. Long marches need food and water. Is relying on Field depots and convoys enough, or should country maps get a gentler ration rule? Needs a playtest after the first map.
7. Is a map-size choice still wanted for country maps (for example a half-resolution "quick" variant)? Plan assumes no.
8. Bake masks are raw 8-bit files to avoid a new dependency. Do you want PNG output too (needs adding one image library, for example `pngjs`)? Plan assumes no.
9. Is `.tmp/bake/<mapId>/` the right default output folder, or do you want a different path outside the repo?
10. Resolved: try available detours, including retreat from a dead end, and report when no route remains.
