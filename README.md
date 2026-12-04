# Marchwater v8

A 3D browser strategy game for 2–8 players. Found a settlement with people and seed, survive the first harvest, train companies and compete for control of the map. A full campaign lasts 80, 160, 180 or 200 minutes in multiplayer.

## Run the game

The checked environment used Node.js 20.20.2 and npm 10.8.2. From this directory run the commands below. The source archive includes a built client. Building again also type-checks the client, game server and verification scripts.

```sh
npm ci
npm run build
npm start
```

Open **http://localhost:2574** on the host. For LAN play, other players open the host computer’s LAN IP on port 2574. The default server listens on all interfaces. Use `BIND=127.0.0.1 npm start` for a private local session or change the port with `PORT=2574 npm start`. A room code is valid only on the server that created it. The host must be reachable over the network. Two separate browser profiles can play on one computer.

1. Enter a name, choose a victory mode and map, set the starting population and click **Create room**.
2. Share the game address and room code. Other lords enter the code and select **Join room**.
3. Each player selects a distinct site and clicks **Claim selected land**. The host clicks **Begin campaign**.
4. For a first village of 24, assign 4 foragers, 4 water carriers, 3 woodcutters, 2 masons, 2 builders and 4 farmers. Under **Land**, select an open tile on the map, sow seed and queue a granary. A growing field requires farmers. Set the harvest split to retain seed.
5. Build a smithy and barracks. Blacksmiths make arms from wood and stone. Train a small infantry company, then form and load it under **Forces**. For a first field expedition, take both food and water.
6. A reload keeps the seat token in the same tab. Click **Resume seat** within two minutes. Restarting the server closes its rooms.

## Controls

| Control | Result |
|---|---|
| Click terrain | Select a field, outpost site or destination. The map shows coordinates, terrain and local weather. |
| Alt + drag / scroll / middle-drag | Orbit, zoom and pan the map. **Center** focuses the home settlement. |
| People | Assign working adults, see proficiency, age, traits and family relationships. |
| Land | Sow, set harvest allocation, queue districts and see available supplies. Use the Build cards to place districts under the cursor. A completed workshop can switch production between guns and carts. A convoy takes an available cart when formed, gaining 48 cargo units. |
| Forces | Form troops or convoys, split, merge, march, engage, escort, withdraw, transfer provisions and scout. Load next to home or a completed depot. For a depot delivery choose **Nearby field depot**. |
| Vessels | Build a boatyard and assign shipwrights to produce boats. Form a vessel with trained troops. Board a company beside a ship, or land troops on an adjacent shore while leaving one crew member aboard. |
| Take Command | During a major engagement or siege, switch to the commander’s viewpoint. Right-click terrain to order the company. Other formations remain under their orders. |
| Gate | Open or close the gate, inspect, trade, welcome or decline. Dispatching a covert party requires enough idle adults and a gate at each end. A detected party reveals its sender. |
| Reports | Read timestamped dispatches, review victory progress or surrender. |
| Field manual | Open the in-game English quick guide. |

## Match rules

One real minute advances one year. Each season lasts fifteen seconds. Territorial Control awards one point per controlled objective each season. Hold the Capital needs eight uninterrupted minutes in the capital. Conquest lets a company on an engagement order besiege a rival seat. A defending garrison can hold off a smaller force. Capturing a seat requires twenty simulated seconds of uncontested control. The final independent realm wins immediately. At the time limit each mode applies its own ranking and tied leaders draw.

Settlement goods begin at zero except seed. Formations have separate cargo and can lose people to prolonged shortages. Dexterity improves work output and the combat contribution of a trained soldier. Scout estimates cover only the wings observed. The server sends a different view to each realm and keeps hidden party origins and enemy strengths on the server.

## Solo Dev Test

Choose **Solo Dev Test** under **Room type**, create the room, claim land and begin. This is a private one-seat sandbox without AI or a match timer. **Advance 1 year** and **Advance 5 years** run the real simulation at once, including rations, work, births, age warnings and deaths. Set foragers and water carriers first. **Exit test** leaves the sandbox.

## Run the checks

```sh
npm test
npm run build
```

With the game server running, open another terminal in this directory.

```sh
npm run check:rooms
npm run check:browser
```

Use `GAME_URL` for another server and `CHROME_BIN` for a Chromium or Chrome executable. The browser check defaults to `/opt/google/chrome/chrome` on Linux. Optional `SCREENSHOT=/tmp/marchwater.png` saves a frame from the browser check.

- **Simulation** tests cover starting supplies, training and retraining, harvest, building without a storehouse, quarterly scoring, capture, surrender, timeout, fog of war, convoy interception, divers, transport, weather, rare arrivals, births and infiltration outcomes.
- **Immigration fairness** compares identical geography across 1,500 simulated years, checks the annual cap, the 1–2 person party size, comparable arrival rates and the aggregate special-event probability.
- **Full clock** runs an eight-realm economy for 4,800 one-second steps to the territorial time limit.
- **Network** checks eight independent WebSocket clients in one campaign and two in each other mode, seat reconnection and matching results across clients.
- **Browser** checks the English interface in two isolated automated Chrome sessions, from room creation and settlement selection through assignment, construction and surrender.

In the v3 capacity check, two realms start with 24 residents, seeds and empty stores. They gather their own supplies with no arrivals and progress through 180 simulated years. One realm reaches 4,734 residents at year 160 and 9,128 at year 180 with old-age deaths enabled.

## Generations, aging and skill growth

One real minute advances a year. Twenty years of accumulated residence produce one birth opportunity per adult. Births are staggered across annual censuses. Households need two adults in town and enough supplies. Workers and formations outside the settlement boundary pause their residence clock.

| Age | Work and combat | Food and water |
|---|---|---|
| 0–19 | No work or military service | 50% of the adult ration |
| 20–59 | 100% of age-adjusted capacity | 100% |
| 60–79 | Drops by 2 percentage points per year from age 60 | Same annual decline |
| 80–84 | 60%. The army panel and field dispatches warn at 80 | 60% |
| 85 | The cohort dies, including members deployed elsewhere | None |

People share a birth-year cohort. The People panel shows civilian and military headcounts by cohort. The individual register remains available for traits and training. Work assignments, recruitment and formation splits use proportional age cohorts from the eligible pool. Armies display age-adjusted strength and the number of members aged 80–84.

An untrained newcomer starts a first occupation at 0.8 efficiency. A career change starts at 0.5. Each 30 seconds of work or supported military training adds 0.1, capped at 1.0. Switching tasks retains earned practice. The 80-minute default covers four generations; select 160 or 180 minutes to reach eight or nine if the campaign stays contested.

The automated checks and simulated full clock are separate from a human balance playtest. The network tests use loopback. There is no public server or persistent campaign database in this release.

## Source map

- `src/maps.ts` and `src/world.ts` define the map templates, seeded terrain, calendar, weather and geographical immigration policy.
- `src/sim.ts` owns the authoritative simulation, accepted orders and private player views.
- `src/server.ts` serves the built game and Colyseus rooms.
- `web/` contains the Three.js board and the interface.
- `PLAN_v1.md` and `DECISIONS_v1.md` record the original design in Vietnamese. See `DECISIONS_v3.md` for the current balance rules and checks.

## v5 map and travel

Map size options are 384 × 384 for up to two players, 576 × 576 for up to four, and 768 × 768 for up to eight. **Center** focuses your town. **Whole map** resets the camera.

Build **Housing** for a residential district, and **Gate** followed by **Walls** to fortify it. Barracks, stables, stores and workshops occupy the production district. Finished walls extend siege time and the area counted as home for population growth. The building models and houses represent districts at the game’s scale.

The Forces tab estimates the remaining trip at current conditions. Crossing forest, rocky ground and bridges costs more time, and weather changes the pace during the trip. A year takes one real minute. See `DECISIONS_v5.md` for measured reference routes and test conditions.

## Maps and climate

| Map | Climate | Terrain |
|---|---|---|
| River Basin | Temperate | River, two lakes, woodland and low hills |
| Frost Valley | Temperate alpine | Mountain ridges and a connected valley floor |
| Tidal Coast | Tropical | Sandy coastline, shallow water and a river mouth |
| Trade Wind Isles | Tropical | Separated islands, beaches and navigable channels |

Temperate maps have four 15-second seasons. Tropical maps have two 30-second seasons, dry and wet, and never receive snow. Weather varies regionally within the season. Winter snow slows crops and travel, and sea storms slow vessels. Use a boatyard and a vessel to travel between separate islands. See `DECISIONS_v6.md` for the gameplay and tests.


## Camera and vegetation in v7

Double-click terrain to recenter at the current zoom. Hold and drag on the second click to pan. Scroll to zoom and Alt-drag to orbit. **Center** returns to your settlement. A distant woodland appears as forest cover. Move closer to see individual crowns and their shadows. Growing grain changes from green shoots to mature seed heads in four visual stages.

With the game running, use `npm run check:zoom` for the 384 map or `MAP_SIZE=768 npm run check:zoom` for the largest map. The check uses software-rendered Chrome and reports whether each wheel event caused a draw by the next animation frame, followed by the timing for a forced redraw. See [the v8 measurements](DECISIONS_v8.md).

## Settlements and field orders

Select a town on the map and use **March** to dispatch troops, civilian expeditions, convoys, or vessels. Drag a box to select outside formations, Shift-click to add or remove one, and right-click to send them to a destination. Land companies sharing that same order join if their paths meet. Select one company and use **Split** to detach a wing.

Choose **Build** at a settlement to preview and place a structure. Wall segments can meet gates, other walls and steep rock. An enclosure uses the same natural obstacles as land navigation. Use **Found village** from a stationary civilian expedition to place a new settlement with four or more adults and the required materials. Choose a town or a nearby expedition to load or unload local stock.

See [the implementation plan](PLAN_v8.md) and [the design decisions](DECISIONS_v8.md).
