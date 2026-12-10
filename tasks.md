# Tasks (one at a time, in order; mark [x] only after the verify passes)

Server for browser checks: `npm run build && npm start` in another shell (default
`http://127.0.0.1:2574`). "Baseline" means the screenshots and counters from T0.

## Sync with main (read before every task)

`main` carries another stream of work (country-scale maps, its own `tasks.md`). Both
streams edit client files, so they meet only at the sync rows below (S0 to S4, then F),
never in between. Between two sync rows neither branch merges the other.

- Direction: `main` into `refactor`, done on `refactor` with `git merge` (no rebase, no
  force-push). After F, `refactor` goes into `main` once.
- Main side: whoever works from main's `tasks.md`. It is the side being merged, so it is
  the side that stops. Refactor side: whoever works from this file. It does the merge.
- The sides never talk directly. The owner relays "stop", "pushed" and "resume", and does
  every push (neither side pushes).

At a sync row, in this order:
1. Refactor side finishes the task it is on, commits green and stops at the row. It tells
   the owner: "Sync Sk: main side, finish your task and stop."
2. Main side finishes the task it is on, commits with build and test green, and stops
   committing to the files named for this row. The owner pushes `main` and gives the
   refactor side main's HEAD.
3. Refactor side: `git fetch`, `git merge origin/main`, resolve, `npm run build && npm test`.
   If it cannot be made green in one sitting: `git merge --abort` and tell the owner; main
   stays stopped until it is. If main added a file that imports `three`, add it to
   `LEGACY` in `tests/layers.test.ts` and to the file list of T10. `docs/architecture.md`
   conflicts: keep both streams' sections.
4. Reference check: capture the T0 scenes from `origin/main` at that HEAD (scratch
   worktree) and from the merged tree, and compare the two. The refactor adds no visuals,
   so any difference is a regression; main's own visual changes are not (the old T0
   baseline is obsolete once main has changed how things look).
5. The owner pushes `refactor` and tells the main side "resume". The main side re-reads its
   frozen list for the next window.

Frozen windows. Each lists what the main side must not edit. If a main task needs a frozen
file, the main side stops and tells the owner; it does not edit. At the sync row itself
all of `web/**` is frozen for main.

| Window | From | Until | Main side must not edit (why) |
|---|---|---|---|
| W1 | S0 pushed | S1 pushed | `web/shapes.ts`, `pieces.ts`, `units.ts`, `actors.ts`, `mounts.ts`, `crowd.ts` (T4, T5 rewrite them) |
| W2 | S1 pushed | S2 pushed | `web/board.ts`, `gestures.ts`, `landscape.ts`, `web/ui/commands.ts` (T6 to T9 cut them) |
| W3 | S2 pushed | S3 pushed | no file moves or renames under `web/` (T10 moves the adapter files; edits are fine) |
| W4 | S3 pushed | S4 pushed | `web/render/three/renderer.ts`, `web/render/three/gestures.ts`, `web/ui/main.ts`, `web/ui/commands.ts` (T11 rewires them) |
| W5 | S4 pushed | F starts | `web/render/three/renderer.ts`, `web/core/quality.ts`, `docs/architecture.md`, `AGENTS.md` (T12, T13) |

Always (until F): main does not edit `web/core/**`, `web/render/port.ts`, `web/render/create.ts`,
`web/render/recording.ts` or `tests/layers.test.ts`. Main's T6 (camera, minimap, large
rectangles) does not start before S2 is pushed, because the camera limits move in T8.

- [x] **T0 Baseline.** Script in `.tmp/render-port/` (not committed) that loads a fixed
  seed (76392), fixed camera presets, summer and winter, and saves screenshots plus
  `stats()` counters to `.tmp/render-port/baseline/`.
  Done when: baseline files exist and two runs agree within a tolerance written in a comment
  at the top of the script (or the script says the images are not stable).
  Verify: run the script twice; run its compare mode.

- [x] **T1 Layers test.** Create `tests/layers.test.ts` with the rules from AGENTS.md and an
  explicit allowlist of today's violators. Add empty target folders only when a file moves in.
  Done when: test passes; adding `import "three"` to a scratch file under `web/core/` makes it fail
  (shown once, then reverted); a stale allowlist entry fails.
  Verify: `npm test`.

- [x] **T2 Move pure files to core.** `git mv web/formation.ts web/glide.ts web/core/`; fix imports
  and tests.
  Done when: no behavior change; layers allowlist shrinks.
  Verify: `npm run build && npm test`.

- [x] **T3 Move DOM files to ui.** `main.ts panels.ts ui.ts commands.ts minimap.ts map-loader.ts
  map-worker.ts` into `web/ui/`; fix `index.html`, worker URL, imports.
  Done when: app loads and plays as before.
  Verify: `npm run build && npm test`, then `npm run check:browser` against a running server.

- [ ] **S0 Sync main into refactor (STOP before T4).** Do not start T4 until this row is `[x]`.
  Main side stops all of `web/**` for the merge only. Merge `origin/main` (3 commits ahead
  at the time of writing). Name collision: main also has `spec.md`, `plan.md`, `tasks.md`
  at the root for its own stream. Default (owner may override before S0): keep main's three
  files at the root; move this stream's three files to `.tmp/render-port/` (gitignored, as
  the Docs policy says) in the merge commit, and keep this Sync section when you do.
  Done when: the merge commit exists, `git status` is clean, root `spec.md`, `plan.md`,
  `tasks.md` are main's, this stream's are in `.tmp/render-port/`.
  Verify: `npm run build && npm test`; `npm run check:browser` on the owner's machine.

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

- [ ] **S1 Sync main into refactor (STOP before T6).** Do not start T6 until this row is `[x]`.
  Gate: main's T5b and T5c are committed and pushed first (T5b changes path steps and
  glide, T5c moves `Explored`; both touch what T6 and T7 extract). Refactor side stops
  after T5; main side stops after its current task. Then window W2 starts.
  Done when: merged, W1 ends, steps 1 to 5 of the Sync section done.
  Verify: `npm run build && npm test`; `npm run check:browser` on the owner's machine.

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

- [ ] **S2 Sync main into refactor (STOP before T10).** Do not start T10 until this row is `[x]`.
  Refactor side stops after T9; main side stops after its current task. This merge ends
  W2 and absorbs main's edits to `board.ts`, `gestures.ts`, `landscape.ts`, `commands.ts`
  while they were frozen (main's T6 may start only after this row). Then window W3 starts.
  Done when: merged, steps 1 to 5 of the Sync section done.
  Verify: `npm run build && npm test`; `npm run check:browser`, `check:render`,
  `check:zoom` on the owner's machine.

- [ ] **T10 Adapter move.** `git mv` `board.ts` to `web/render/three/renderer.ts` and move
  actors, crowd, mounts, landscape, pieces, vegetation, units, gestures into
  `web/render/three/`; renderer implements `RenderPort`.
  Gate: open question 1 (gestures) answered first.
  Done when: grep from spec "Done when" 1 prints nothing; allowlist is empty.
  Verify: `npm run build && npm test`; `npm run check:browser`; compare mode.

- [ ] **S3 Sync main into refactor (STOP before T11).** Do not start T11 until this row is `[x]`.
  Refactor side stops after T10 (a wave of `git mv`); main side stops after its current
  task. Edits main made to files that T10 moved follow the rename in the merge. Then
  window W4 starts: T11 deletes `Board` and rewires `ui/main.ts` and `ui/commands.ts`.
  Done when: merged, W3 ends, steps 1 to 5 of the Sync section done.
  Verify: `npm run build && npm test`; `npm run check:browser` on the owner's machine.

- [ ] **T11 Session wiring.** `web/core/session.ts` owns snapshot, selection, `placing`, motion,
  scene derivation and calls the port. `ui/main.ts` and `ui/commands.ts` call `Session`,
  not the renderer. Delete the old `Board` class.
  Done when: `web/board.ts` is gone; `grep -n "board\." web/ui` is empty; an end-to-end
  Node test feeds fixture snapshots plus pointer input into `Session` with a RecordingPort
  and asserts the port calls.
  Verify: `npm run build && npm test`; `npm run check:browser`; `npm run check:render`.

- [ ] **S4 Sync main into refactor (STOP before T12).** Do not start T12 until this row is `[x]`.
  Refactor side stops after T11; main side stops after its current task. Then window W5.
  Done when: merged, W4 ends, steps 1 to 5 of the Sync section done.
  Verify: `npm run build && npm test`; `npm run check:browser`, `check:render` on the
  owner's machine.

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

- [ ] **F Final merge (STOP after T13).** Both sides stop.
  Main side stops all of `web/**` until `refactor` is in `main`. Refactor side runs one last
  sync (steps 1 to 5 of the Sync section, with main's HEAD), then the owner merges
  `refactor` into `main` (fast-forward expected; squash only if the owner chooses). After
  this row both streams work on `main`, on the new structure: the main side reads
  `AGENTS.md` (Client layers) before its next task, and `origin/refactor` is deleted.
  Done when: `main` contains `refactor`, `npm run build && npm test` pass on `main`, the
  owner has run `check:browser`, `check:render`, `check:zoom` on `main` on a real GPU.
  Verify: commands above.
