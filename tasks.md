# Tasks (one at a time, in order; mark [x] only after the verify passes)

Server for browser checks: `npm run build && npm start` in another shell (default
`http://127.0.0.1:2574`). "Baseline" means the screenshots and counters from T0.

- [ ] **T0 Baseline.** Script in `.tmp/render-port/` (not committed) that loads a fixed
  seed (76392), fixed camera presets, summer and winter, and saves screenshots plus
  `stats()` counters to `.tmp/render-port/baseline/`.
  Done when: baseline files exist and two runs agree within a tolerance written in a comment
  at the top of the script (or the script says the images are not stable).
  Verify: run the script twice; run its compare mode.

- [ ] **T1 Layers test.** Create `tests/layers.test.ts` with the rules from AGENTS.md and an
  explicit allowlist of today's violators. Add empty target folders only when a file moves in.
  Done when: test passes; adding `import "three"` to a scratch file under `web/core/` makes it fail
  (shown once, then reverted); a stale allowlist entry fails.
  Verify: `npm test`.

- [ ] **T2 Move pure files to core.** `git mv web/formation.ts web/glide.ts web/core/`; fix imports
  and tests.
  Done when: no behavior change; layers allowlist shrinks.
  Verify: `npm run build && npm test`.

- [ ] **T3 Move DOM files to ui.** `main.ts panels.ts ui.ts commands.ts minimap.ts map-loader.ts
  map-worker.ts` into `web/ui/`; fix `index.html`, worker URL, imports.
  Done when: app loads and plays as before.
  Verify: `npm run build && npm test`, then `npm run check:browser` against a running server.

- [ ] **T4 Port and scene types.** `web/render/port.ts` (types only), `web/render/recording.ts`
  (RecordingPort), `web/core/types.ts` (`Vec3`, ids). Nothing uses them yet.
  Done when: `tests/layers.test.ts` proves `port.ts` has no engine type or DOM reference.
  Verify: `npm run build && npm test`.

- [ ] **T5 Looks as data.** Replace `Part.geo` with a shape kind; model builders (`figureModel`,
  buildings, mounts) return plain data from `web/core/looks.ts`; the adapter maps kinds to
  geometry (`render/three/shapes.ts`).
  Done when: `web/core/looks.ts` has no `three`; unit test pins part counts and colors for
  each model kind; screenshots match baseline.
  Verify: `npm run build && npm test`; compare mode against baseline.

- [ ] **T6 Scene derivation.** Extract from `Board.apply`/`syncUnits` into `web/core/scene.ts`
  `deriveScene(world, snapshot, view): SceneState` (rebuild key, pieces, standing people,
  fog inputs, season). Board consumes `SceneState` for these parts. Confirm vegetation
  placement is deterministic (spec assumption).
  Done when: golden tests on at least three fixtures (new town; fields and works under
  construction; winter with partial sight) in `tests/fixtures/`; screenshots match baseline.
  Verify: `npm test`; compare mode.

- [ ] **T7 Motion.** Extract `Mover`, `syncMovers`, `glideFrame`, `placeMover`, `partyOffset`
  into `web/core/motion.ts`; it outputs `Pose[]` per frame; Board only draws poses.
  Done when: unit tests cover route follow, re-route, same-tile offsets, stop; existing
  `glide`/`formation` tests pass; `check:render` glide counters equal baseline.
  Verify: `npm test`; `npm run check:render`.

- [ ] **T8 Camera limits and selection model.** Move `nearLimit`, `mapLimit`, `overview`,
  `translate` math and selection/highlight decisions (`drawSelection`'s data) into
  `web/core/camera.ts` and `web/core/selection.ts` with plain vectors.
  Done when: unit tests for map edges, near/far limits, overview; zoom feel unchanged.
  Verify: `npm test`; `npm run check:zoom`.

- [ ] **T9 Picking split.** Adapter `pick(x, y)` returns raw candidates; `web/core/pick.ts`
  decides own/enemy/town/ground (`ownTargets`, `hit`).
  Done when: unit tests with a RecordingPort cover own unit, enemy unit, town, empty ground,
  and shift-click.
  Verify: `npm test`; `npm run check:browser`.

- [ ] **T10 Adapter move.** `git mv` `board.ts` to `web/render/three/renderer.ts` and move
  actors, crowd, mounts, landscape, pieces, vegetation, units, gestures into
  `web/render/three/`; renderer implements `RenderPort`.
  Gate: open question 1 (gestures) answered first.
  Done when: grep from spec "Done when" 1 prints nothing; allowlist is empty.
  Verify: `npm run build && npm test`; `npm run check:browser`; compare mode.

- [ ] **T11 Session wiring.** `web/core/session.ts` owns snapshot, selection, `placing`, motion,
  scene derivation and calls the port. `ui/main.ts` and `ui/commands.ts` call `Session`,
  not the renderer. Delete the old `Board` class.
  Done when: `web/board.ts` is gone; `grep -n "board\." web/ui` is empty; an end-to-end
  Node test feeds fixture snapshots plus pointer input into `Session` with a RecordingPort
  and asserts the port calls.
  Verify: `npm run build && npm test`; `npm run check:browser`; `npm run check:render`.

- [ ] **T12 Quality tiers.** `web/core/quality.ts` (`low` | `high`), `port.setQuality`; the adapter
  maps tiers onto knobs that exist today (pixel-ratio cap, shadow update policy, tree draw
  distance; confirm in code). `high` equals today's behavior. Selection by `?quality=` URL
  param only; a settings UI is a later change.
  Done when: `high` matches baseline; `low` shows lower numbers in `stats()`.
  Verify: `npm test`; `npm run check:render` with and without `?quality=low`.

- [ ] **T13 Finish.** Full `npm run build`, `npm test`, all `check:*`. Review own diff for
  leftovers. Update `docs/architecture.md` in place; add ADR `0016-renderer-port.md`
  (alternatives: keep `Board`, port to Unity, port to Babylon.js). In `AGENTS.md` remove the
  migration note and add `tests/layers.test.ts` to "Done means". Delete `.tmp/render-port/`.
  Done when: every item in spec "Done when" is true and reported, including anything not verified.
  Verify: commands above.
