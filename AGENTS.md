# Project instructions

## Project facts
Keep this section under 60 lines. Add a rule only after the same mistake happens twice.
- Stack: TypeScript on Node.js 20. Colyseus rooms and Express on the server, Three.js and Vite in the browser, `node:test` through tsx for tests.
- Run / test / lint / typecheck commands: `npm ci`; `npm run build` (typecheck, client build, server bundle); `npm test`; `npm run dev` (server from sources, no build); `npm start` (server from the build); `npm run check:rooms` and `npm run check:browser` need a server running.
- Code conventions: `src/sim/orders/` validates and applies player commands; `src/sim/systems/` advances one second of game time; `src/world/` builds terrain; `src/net/` owns rooms and delivery. The browser imports shared pure logic (`src/world`, `src/maps.ts`, `src/settlement.ts`) and only types from `src/sim`, never its runtime code.
- Client layers (`web/`): keep the renderer replaceable (Three.js today; Babylon or Unity possible later).
  - `web/core/`: pure TypeScript. No `three`, no DOM (`window`, `document`, `HTMLElement`), import render contracts from `web/render/port.ts` only. It owns every game-facing decision: snapshot to `SceneState`, selection, camera limits, formation layout, motion tracks (glide), LOD and quality policy. It may import shared pure logic from `src/`.
  - `web/render/port.ts`: the only way core and ui ask for pixels. Plain data in and out: string ids, `{ x, y, z }` numbers, enums. No engine object (`Object3D`, `Vector3`, `Material`, `Texture`) crosses it in either direction.
  - `web/render/three/`: the only code that imports `three`. Implements the port: geometry, instancing, shaders, raycasting. A shader documents its inputs in a header comment (its material contract). It never decides game rules.
  - `web/ui/`: DOM panels and command handling. Talks to core and the port, never to `three`.
  - Looks (shape kinds, colors, LOD levels, animation clip names) are data in core; the adapter turns them into meshes. glTF is the model exchange format.
  - A visual feature has two parts: data in `SceneState` (core, unit-tested without a GPU) and drawing code in the adapter. Each ships a low and a high quality tier.
- Do not: mutate terrain tiles (rooms share cached maps); show players any error text that is not a `RuleError`; put balance numbers in docs (point `docs/rules.md` at the constants). Never import `three` outside `web/render/three/`; never keep game state in scene objects; never write a class that both decides and draws (no new `Board`).
- Done means (and how to verify it): `npm run build` and `npm test` pass, including `tests/layers.test.ts`. Changes to `src/net/` also pass `npm run check:rooms` against a running server. Changes to `web/` also pass `npm run check:perf` against a running server.

## Performance rules
- Design for the largest map (Akitsu, 1536 × 2304), and try the change there.
- No loop over every map cell during play. Do whole-map work while loading, then redo only what changed (`Explored.takeFresh`) and keep running totals.
- Repeated things are instanced or merged: draw calls grow with kinds and regions, not with object count. Copy the unit layer or terrain regions.
- Every new visual says what happens far away: simpler, merged or hidden.
- In the frame loop, do work only for what moved or is visible; reuse objects instead of allocating.
- Keep a frame under 16 ms. Work over 50 ms moves to loading, is split across frames, or goes to a Web Worker.
- Measure before and after (F8 meter, `?stats`, browser Performance panel). Do not raise a budget in `tests/perf.ts` to get green; see [ADR 23](docs/adr/0023-performance-budgets.md).

## Docs policy
- Git history is the only version store. Never put versions in filenames (no *_v2, *_final).
- Allowed docs, nothing else:
  - README.md: what it is, how to run/test. No changelog, no rationale.
  - docs/architecture.md: how the system works NOW. Edit in place.
  - docs/rules.md: current game rules and balance numbers. Edit in place.
  - docs/adr/NNNN-short-title.md: ONE significant decision each
    (Context, Decision, Consequences, Status). Never edit an accepted ADR;
    add a new one that supersedes it.
- Before creating any new .md file, update an existing one. If none fits, ask.
- Plans, scratch notes, screenshots, reports go in .tmp/ (gitignored). Delete when done.
- After each task: update architecture.md / rules.md if behavior changed.
  Add an ADR only if you chose between real alternatives.
- Docs language: English.

## Repo hygiene
- Never commit node_modules/, dist/, .tmp/, logs.

## Commands
npm ci | npm run build | npm test | npm start
