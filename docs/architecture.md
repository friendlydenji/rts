# Architecture

## Room and simulation

Express serves the built browser client and the health endpoint. Colyseus gives each room its own authoritative `Game` and routes messages by session ID. The room owns connections, reconnect tokens, request limits, and the selected settlement and register page for each seat. The game owns membership, the simulation clock, settlements, and formations. [Server entry](../src/server.ts) · [Room adapter](../src/net/room.ts)

A realm identifies a player. Its towns have distinct map anchors, local residents, stock, crops, construction queues, and visitors. A field party carries its people, stock, current cell, route, and orders. The simulation keeps an individual record for each person. Traits belong to people and are inherited through the birth system. Military, economic, and settlement orders share the same entry point. The dispatch table resolves the order after checking the issuing realm, town ownership, and match phase. Each handler validates its own arguments and resource requirements. [State types](../src/sim/state.ts) · [Order dispatch](../src/sim/orders/index.ts)

Each simulation step advances one second. The system order matters. An annual age census can remove residents before the economy counts workers. Workers and formations move before the residence system credits births. Visitors, captures, and victory resolve next. The game then records enemy sightings. The normal clock and solo time advance use the same simulation steps. The shared `src/sim.ts` entry point keeps callers independent of the internal file layout. [Game loop](../src/sim/game.ts) · [Simulation systems](../src/sim/systems/)

## Network messages and visibility

The browser sends orders and requests a private view for a settlement or a register page. A request from one seat cannot select another realm's town. A domain error returns a player-facing reason. An unexpected order error is logged on the server and returns a generic rejection. An exception during a room update closes the affected room.

Each simulation second makes all connected seats eligible for a refresh. Between ticks, a private order or a page change can refresh only the requester. A shared change marks all affected views for delivery. The room combines repeated requests for the same seat before sending a complete view. A request that arrives after a quiet interval is answered at once; requests within 100 ms of the previous view wait for the next scheduled delivery. Each client has a request budget shared by orders, page and town selection, and explicit sync. The room allows a burst of 12 requests and replenishes six per second. A throttled order always receives a rejection so the browser can release its pending command; any other throttled request produces only a notice. WebSocket frames also have a size limit. [Delivery and rate limiting](../src/net/room.ts)

The simulation constructs each view on the server. A realm receives its own forces, local stock, aggregate population, one page of individual records, and selected reports. Enemy formations appear as observed contacts. The server filters foreign building footprints by sight and omits covert party origins from gate records. The lobby and campaign member list includes founding site and whether the member's primary town has a completed gate. The gate panel uses this public flag to list destinations. The browser's `Snapshot` type derives from the view function. [View construction](../src/sim/view.ts)

## Terrain and rendering

The map specification consists of a seed, template, and size. The Node server and browser generate terrain in separate workers. The server caches recent maps, shares concurrent requests for the same specification, and bounds the queue of distinct maps. In the lobby, changing the map selection supersedes the older browser request. A worker transfers packed cells and public map metadata. Terrain lives in typed arrays, one byte of ground type and three 32-bit values per cell, instead of one object per cell. Packed terrain uses 13 bytes per playable cell. In-memory rows use a fixed stride of 1536 cells. Each room keeps its mutable settlements, people, and orders separate from cached terrain. [Map generator](../src/world/generate.ts) · [Server cache](../src/net/maps.ts) · [Browser loader](../web/ui/map-loader.ts)

Room snapshots include the server's terrain fingerprint. The browser compares it with the fingerprint of its local terrain before rendering the room. A mismatch requires authoritative public terrain from the server, which compresses each map once and serves it with gzip when the browser accepts it. The fingerprint covers terrain and public map metadata. Gameplay validation always uses the server's map. [Terrain encoding](../src/world/transfer.ts) · [Browser room entry](../web/ui/main.ts)

The simulation stores cells with a fixed row stride. Movement can cross a diagonal when both side cells are passable. The pathfinder uses octile A* and straightens runs where terrain allows. Walls and enclosure still use edge-connected cells. See [ADR 20](adr/0020-straight-movement.md). The Three.js board renders a continuous surface and maps a ground click back to simulation coordinates. Terrain is split into 32 × 32 patches, and vegetation is instanced and loaded by distance. While the camera moves and frames take longer than 32 ms, the renderer lowers its pixel ratio and restores it shortly after the camera stops. The renderer schedules frames for camera movement and changed scene data. Formations are not part of the static scene pieces. The server moves them several tiles per simulation second, so the browser animates each one every frame: it replays the tiles between two snapshots, taken from the path in the previous snapshot, at a constant speed and one tick behind the server, and faces the figure along its route. Observed enemy contacts move in a straight line between consecutive sightings and jump when the sighting was stale. Selection rings, route lines and the command camera follow the drawn position, and a tab returning from the background or a fast-forward skips the animation. Workers standing on tiles and civilians away from home are kept out of the static pieces as well: one instanced layer draws them and moves instances in place, so a worker changing tile does not rebuild houses, walls and fields, and they jump to the new tile instead of gliding, see [ADR 15](adr/0015-one-glide-and-an-instanced-unit-layer.md). [Unit layer](../web/units.ts) Seedbeds and crops are instanced, one draw call for the beds and one per growth stage. Armies and convoys are drawn as crowds of glTF figures that stand where the snapshot's people, jobs and stock say they should, as decided in [formation](../web/core/formation.ts) and built in [crowd](../web/crowd.ts); horses and carts come from [mounts](../web/mounts.ts), and models load in [actors](../web/actors.ts), see [ADR 14](adr/0014-character-models.md). The authoritative realm accumulates explored cells from its sight sources. March planning and travel estimates treat unexplored cells as open with neutral terrain. Formations validate actual crossings as they move and update their planned route when they learn of a barrier. The browser remembers which cells the realm has seen ([explored](../web/explored.ts)) and shows them on a parchment chart when the camera is zoomed out to the whole map ([parchment](../web/parchment.ts)), see [ADR 16](adr/0016-explored-chart-and-camera.md). [Glide](../web/core/glide.ts) The client shares footprint and enclosure calculations with the simulation. The server checks occupancy and paths against the full room state when accepting an order. [World coordinates](../src/world/model.ts) · [Pathfinding](../src/world/route.ts) · [Placement](../src/settlement.ts) · [Board](../web/board.ts)

The client code is split by what changes together. [Board](../web/board.ts) owns the scene, camera and frame loop. [Camera math](../web/core/camera.ts) computes zoom limits, whole-map framing and map-edge clamping. [Selection](../web/core/selection.ts) describes which units, routes and points to highlight. Board projects those highlights on the terrain. [Gestures](../web/gestures.ts) handles pointer timing and camera gestures. Board projects candidates under the pointer or inside a selection box. [Picking](../web/core/pick.ts) decides which candidates are selectable, which sightings can be attacked and how Shift changes the selection. [Scene derivation](../web/core/scene.ts) turns the world and snapshot into season, sight, static pieces and standing people. The static-piece key changes when the data being drawn changes. [Pieces](../web/pieces.ts) draws the static town pieces, [units](../web/units.ts) draws instanced people, and [motion](../web/core/motion.ts) derives formation poses from successive snapshots and frame times. [Glide](../web/core/glide.ts) follows the path between those snapshots. Board positions each model on the terrain and advances nearby animation clips. [Looks](../web/core/looks.ts) describes figures, buildings and mounts with shape kinds, colors and transforms. The [Three.js shape adapter](../web/render/three/shapes.ts) maps those kinds to geometry. [Panels](../web/ui/panels.ts) and [UI helpers](../web/ui/ui.ts) hold the side panel markup that [main](../web/ui/main.ts) uses.

Formation summaries cache troop branches, birth cohorts, and rations for the current game year. Replacing the member array or incrementing the formation revision invalidates the summary. Private views and watchtower reports use the same summary. [Formation summary](../src/sim/service-summary.ts)

## Build and runtime

`npm run build` bundles the server and the map worker with esbuild into `dist-server/`, and `npm start` runs that bundle. `npm run dev` runs the same modules from source through tsx. The release archive includes `dist` and `dist-server`.

## Limits and verification

- Rooms live in process memory. A room code and reconnect token refer to the creating server. Restarting that process ends its matches. A disconnected seat has a two-minute reconnect window.
- The simulation accepts an injected random-number generator for tests. Entity IDs use random UUIDs. The seed reproduces the map, while a byte-identical match replay would also require recording identity allocation, simulation randomness, and commands.
- Full private views still cost time to compute and encode as armies and populations grow. Population uses shared birth years while preserving individual job, practice, parent, position, and trait records. Large-population tests exercise the cost of those records.
- The automated multiplayer check uses loopback. It checks agreement and reconnect behavior, with up to eight seats. Internet latency, packet loss, and human balance play remain outside its coverage.
- `npm run check:render` plays a solo campaign with parties on long marches and prints, per second, the town rebuilds, update time, frames drawn and draw calls. `FIELDS=40` makes the town heavier. The numbers depend on the renderer. `CHECK_TIMEOUT` (milliseconds) raises the per-step timeout of the browser check, which software-rendered Chrome on a slow machine can exceed.
- The default zoom test uses software-rendered Chrome at 1280 × 800. It counts draws after wheel events and measures forced redraws with pixel readback. These timings include synchronization and depend on the renderer. Hardware GPU measurements and human playtest findings require their own machine, date, and test conditions. Linux WebKit coverage is distinct from a run in Safari on an Apple device.

See [how to run the checks](../README.md#run-the-checks).

## Decision records

- [Server authority and realm visibility](adr/0001-authoritative-realm-views.md)
- [Birth-year cohorts](adr/0002-birth-year-cohorts.md)
- [Campaign time scale](adr/0003-campaign-clock.md)
- [Full private snapshots](adr/0004-full-snapshots.md)
- [Seeded terrain and agreement](adr/0005-seeded-terrain.md)
- [Room lifetime and version ownership](adr/0006-room-lifetime.md)
- [Map generation in workers](adr/0007-map-workers.md)
- [Settlement-local stocks and transfer](adr/0008-settlement-logistics.md)
- [Walkability determines enclosure](adr/0009-walkable-enclosures.md)
- [Group order identity](adr/0010-group-order-merging.md)
- [Compiled server bundle](adr/0011-compiled-server.md)
- [Terrain cells in typed arrays](adr/0012-typed-array-terrain.md)
- [Direct map commands](adr/0013-map-commands.md)

## Campaign interface

The campaign desk previews the selected map and shows the room and claim state. In a live campaign, the Battlefield and Realm views share the same board and snapshot. Switching views preserves the camera, selection, and current administration tab. The minimap caches sampled terrain and redraws the camera outline and markers from the current realm view.

Defeated seats receive public campaign snapshots with no private realm payload. A Solo Dev Test fast-forward is serialized by the room and runs in time-bounded batches. The room rejects other orders while its advance is running and resumes the normal clock afterward.
