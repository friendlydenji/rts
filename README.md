# Marchwater

Marchwater is a desktop browser strategy game for 2–8 players. Found a settlement with people and seed, organize the first harvest, and send expeditions across a shared map. Solo Dev Test lets one player run the same simulation.

## Run locally

Use Node.js 20 and npm. From the repository root, run these commands.

```sh
npm ci
npm run build
npm start
```

Open [the game on this computer](http://127.0.0.1:2574). To host on your LAN, start with `BIND=0.0.0.0 npm start` and give the other players your computer's LAN address and port. To change the port, set `PORT` when starting the server. For development without a build step, `npm run dev` runs the server from the TypeScript sources.

## Start a campaign

1. Enter a name, choose starting population and victory condition. The available map is Akitsu Isles, with fixed dimensions and up to eight seats. Development mode also permits a custom seed. Select **Create room**, then share the room code with players using **Join room**.
2. Each player claims a distinct arrival site. After the host selects **Begin campaign**, right-click to move the founders. Choose **Place starting tent** and click open land near the group.
Command card: the bottom-right buttons answer to `QWER`, `ASDF`, `ZXCV` by position; arrow keys move the camera.\n\nMarch: press `W` and left-click a destination (**Customize** sets the load). Right-drag with units selected draws their front. While placing an order, left-click confirms and right-click cancels. A drag box that catches troops selects only troops.

3. Select workers or formations and right-click a resource marker. Send groups to fresh water, wild food or fish, wood, and stone. Deliveries go to the tent at first. Scout for stone and reassign groups when their source is empty. Use **Realm → Production** to sow a field, then right-click the field with units selected to work it.
4. In **Battlefield**, click the settlement and choose **Build**. Select adults and right-click the construction site. A completed Granary receives food and crop deliveries. Place a smithy to make arms and barracks to train recruits. Choose **March**, select people and supplies, then right-click a reachable destination.

For a one-player session, select **Solo Dev Test** before creating the room. Claim land and begin as usual. **Advance 1 year** and **Advance 5 years** run the simulation with the current assignments and supplies.

After an unexpected disconnection, open the same server in the original tab and select **Resume seat** within two minutes.

## Map controls

| Action | Control |
| --- | --- |
| Inspect or select | Left-click a town, formation, or piece of terrain. |
| Select several formations | Drag with the left button. The box prioritizes your mobile units over towns. Shift-click to add or remove a formation. Drag around residents to select them, then right-click to move them directly. |
| Move or engage | With units selected, right-click terrain to move or a visible enemy to engage. |
| Gather or work | Right-click a resource marker, unfinished construction, or sown field with units selected. |
| Detach a wing | Select one army, choose **Split**, then give the selected wing a destination. |
| Place a building | Select a town, choose **Build**, then a building card. Move the preview and left-click to place. For a wall, click the start and end. Right-click or press **Esc** to cancel. |
| Pan | Middle-drag, arrow keys, or hold the cursor at a screen edge. |
| Adjust the camera | Scroll to zoom toward the pointer. Double-click to center on the pointer. Alt-drag to orbit. **Center** returns to your town and **Whole map** fits the board. |
| Command one formation in battle | Select **Take Command** during a major engagement or siege. Other formations continue their orders. |

## Export a recipe map

Run the bake command from the repository root. It runs without starting the game.

```sh
npm run bake -- akitsu --size 1536x2304 --seed 76392 --out .tmp/bake/example
```

The seed defaults to 0 and the output directory defaults to `.tmp/bake/<mapId>/`. Use an unused or empty directory. Each axis accepts any integer size from 33 within the engine's index limits. Width cannot exceed the fixed stride of 1536 cells.

Each RAW file starts with the north row. `height16.raw` stores little-endian unsigned 16-bit samples. To recover an elevation, compute `min + sample / 65535 * (max - min)` using `heightRange` in `bake.json`. The JSON records the recipe's normalized sea level and the elevation datum `seaLevelHeight`. Each mask uses one byte per cell, with 255 marking the cells in that layer.

## Run the checks

```sh
npm test
npm run build
```

With the built server running, run the multiplayer and browser checks from another terminal.

```sh
npm run check:rooms
npm run check:browser
node --import tsx tests/field-browser.ts
npm run check:zoom
npm run check:render
npm run check:perf
```

Set `GAME_URL` for another server or `CHROME_BIN` for another Chrome executable. Set `CHECK_TIMEOUT` (milliseconds, default 22000) if the browser check times out on a slow machine. The default Chrome path on Linux is `/opt/google/chrome/chrome`. The room check connects up to eight independent WebSocket clients. The browser check plays an Akitsu two-player campaign, a solo session, and verifies claim and start on the fixed-size release map. Set `BROWSER_SCENARIO=recipe` to run the recipe room check by itself.

For Firefox and WebKit, install the corresponding Playwright browsers, then run the same browser check.

```sh
npx playwright-core install firefox webkit
BROWSER=firefox npm run check:browser
BROWSER=webkit npm run check:browser
```

The browser, zoom, render and performance checks default to Firefox. The zoom check uses the full Akitsu map. Run `GPU=1 npm run check:zoom` to require a hardware renderer. Set `BROWSER=chromium` explicitly to use Chrome. Record the date, renderer, browser, and map size alongside any timings.

## Assets

Three images in `web/public/vegetation/` were created with an image-generation tool during the v7 work. `canopy.webp` holds cut-out oak, pine, and palm canopies seen obliquely from above. `meadow.webp` shows wild grass seen from directly above. `cereal.webp` holds cut-out clusters of seedlings, green grain, and ripe ears.

Akitsu Isles uses simplified [Natural Earth 1:10m coastline geometry](https://www.naturalearthdata.com/) and relief adapted from [GSI elevation tiles (DEM10B)](https://cyberjapandata.gsi.go.jp/development/ichiran.html). Marchwater rotates, resamples, and edits the terrain for gameplay. The river and crossing geometry is authored for the game. Akitsu's farmer, porter, and samurai-inspired GLB models are original Marchwater assets generated by [the character script](scripts/akitsu-characters.py), and its building models by [the building script](scripts/akitsu-buildings.py).

See the [game rules and balance sources](docs/rules.md), [architecture and known limits](docs/architecture.md), and [decision records](docs/adr/).
