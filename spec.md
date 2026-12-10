# Spec: renderer-portable client (core / port / adapter)

## Goal
Restructure `web/` so the game logic of the client is independent of Three.js,
and every Three.js detail sits behind one narrow interface (`RenderPort`).
A later port to Babylon.js or Unity then rewrites only the adapter, not the
selection, camera limits, formation, motion, LOD or quality logic or their tests.
No visible change for players.

## Context
- `web/board.ts` (1,094 lines) is one class that creates the renderer, owns the
  camera and OrbitControls, picks with a raycaster, draws selection rings and
  previews, syncs movers (glide + Three groups), rebuilds town pieces keyed by
  `JSON.stringify(...)`, drives fog/season, keeps perf counters.
- Already clean seams: `Board.onLeft/onRight/onBox/onHover/onCameraDraw` callbacks;
  `glide.ts` and `formation.ts` have no Three.js import; `tests/glide.test.ts`,
  `tests/formation.test.ts`, `tests/landscape.test.ts` exist.
- Files importing `three`: actors, board, crowd, gestures, landscape, mounts,
  pieces, shapes, units, vegetation (about 2,950 lines).
- Outside callers of Board: `main.ts` (update, chartCorners, callbacks, stats),
  `commands.ts` (select, showPreview, placing, cancelGesture).
- Models: Knight.glb has 6,952 triangles, 41 joints, 15 primitives (measured).
- Browser tests need a running server: `check:browser`, `check:render`, `check:zoom`.
- Rules for the new layers are in `AGENTS.md` (Client layers).

## Users
Developers and agents who will add visuals (water, grass, crowd instancing) and,
possibly later, a second renderer.

## Expected behavior
Identical gameplay and look. Internally:
1. `web/core/` derives a plain-data `SceneState` from `World` + `Snapshot` + local
   UI state, and owns selection, camera limits, motion tracks, LOD/quality policy.
2. `web/render/port.ts` defines `RenderPort` (data in, data out, string ids).
3. `web/render/three/` implements it; `Board` is dissolved into it.
4. `web/ui/` holds DOM code and talks to core and the port only.
5. Core runs in Node tests against a `RecordingPort` (no GPU, no DOM).

## Constraints
- Rules in `AGENTS.md` apply. Shared pure logic stays in `src/`.
- Behavior-preserving: each task leaves the game running; one task at a time.
- No new runtime dependency.
- No engine object crosses the port. No DOM in core.
- Quality tiers (`low`/`high`) exist in the port but this change adds no new visuals.

## Out of scope
- New visuals: water, grass, crowd instancing/VAT, tree upgrades (separate specs on top).
- Porting to Unity or Babylon.
- Server and `src/` changes, protocol changes.
- Replacing OrbitControls (it stays inside the adapter for now).

## Done when
1. `grep -rlE "from ['\"]three" web | grep -v '^web/render/three/'` prints nothing.
2. `tests/layers.test.ts` passes: it fails on any `three`/DOM import in `web/core/`,
   any import of `web/render/three/` from outside it, and any engine type in `port.ts`.
3. `web/board.ts` no longer exists.
4. A Node test drives core with a `RecordingPort`: snapshot fixtures in, expected
   `SceneState` (golden JSON) and port calls out. Runs without GPU or DOM.
5. `npm run build` and `npm test` pass.
6. `check:browser`, `check:render`, `check:zoom` pass against a running server, and
   baseline vs final screenshots of the fixed scenes differ only within the agreed
   tolerance (see Open questions).
7. `docs/architecture.md` describes the new layers; ADR 0016 records the decision.

## Assumptions
- Playwright's Chromium can run in the sandbox with software rendering (as `check:render` did before).
- Keeping OrbitControls in the adapter is acceptable for the first migration.
- `commands.ts` (728 lines) touches DOM, so it moves to `web/ui/` unchanged except for its Board calls.
- Vegetation placement is deterministic from seed and tile data; to be confirmed in T6.

## Open questions
1. Gestures (`gestures.ts`, 231 lines, tied to OrbitControls): keep in the adapter (default, cheaper), or move the click/drag/pinch state machine into core now (more portable, riskier)?
2. Are software-rendered screenshots stable enough for pixel comparison? If not, fall back to draw-call/instance counters plus manual review on a GPU machine.
3. Should `minimap.ts` (2D canvas) live in `web/ui/` (default) or behind the port?
