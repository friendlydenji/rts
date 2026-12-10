# Plan: renderer-portable client

## Tech choices (and why)
- **Plain-data `SceneState`, applied once per snapshot.** Static things (town pieces,
  standing people, fog, season) change only when a snapshot changes, so the port gets
  a coarse `apply(scene)`, not per-frame calls. Cheap across any boundary (JS bridge, wasm).
- **Motion stays in core; the port gets per-frame `Pose[]`** (`{ id, x, z, yaw, speed, look }`).
  Glide, formation offsets and re-routing are logic that must not be rewritten per engine.
  Poses are small plain records. Revisit (typed arrays, tracks sampled by the renderer)
  only if an out-of-process adapter or thousands of instances make this the bottleneck.
- **World coordinates `{x, z}` and tile indices cross the port, never heights.**
  The adapter reads heights from `World` (pure typed-array data from `src/world`).
- **Picking returns raw candidates; core decides meaning.** The adapter raycasts and
  reports `{ ground?, units: [{ id }], towns: [...] }`; own/enemy and command semantics
  stay in core, so they are tested without a GPU.
- **OrbitControls stays in the adapter.** It reports `CameraState` upward; core owns
  the limits as pure functions the adapter calls. Replacing it would change the feel
  of zoom/pan and is out of scope.
- **Looks as data.** `Part.geo` (a `BufferGeometry`) becomes `shape: "box" | "sphere" |
  "cone" | "trunk"`. The adapter maps kinds to geometry and materials.
- **Layer rules enforced by a test, not a new tool.** `tests/layers.test.ts` scans
  imports with a regex. No eslint plugin or dependency-cruiser. A shrinking allowlist
  covers files not yet migrated; a stale allowlist entry also fails.
- **Recording port for tests.** `RecordingPort` stores every call. Core is tested
  end to end in Node with snapshot fixtures and golden JSON.

## Folder structure (target)
```
web/
  core/      pure TS: scene.ts, motion.ts, camera.ts, selection.ts, pick.ts,
             looks.ts, quality.ts, session.ts, formation.ts, glide.ts, types.ts
  render/
    port.ts            RenderPort, SceneState, Pose, PickResult, CameraState, Quality
    recording.ts       RecordingPort (test double; no engine imports)
    three/             renderer.ts (was board.ts), shapes.ts, actors.ts, crowd.ts,
                       mounts.ts, landscape.ts, pieces.ts, vegetation.ts, units.ts,
                       gestures.ts
  ui/        main.ts, panels.ts, ui.ts, commands.ts, minimap.ts, map-loader.ts, map-worker.ts
  index.html, public/ (unchanged location)
tests/       layers.test.ts, scene.test.ts, motion.test.ts, camera.test.ts, pick.test.ts,
             session.test.ts, fixtures/*.json
```

## Main components
- `SceneState`: `{ key, season, sight?, pieces[], people[], preview?, selection }`.
  `key` replaces today's `JSON.stringify` rebuild key (computed in core).
- `RenderPort`: `setMap(world)`, `apply(scene)`, `setPoses(poses)`, `setSelection(view)`,
  `showPreview(view?)`, `setCamera(state, animate?)`, `camera()`, `pick(x, y)`,
  `project(world)`, `setQuality(tier)`, `stats()`, plus event hooks for pointer input
  and camera changes.
- `Session` (core): owns latest snapshot, selection, interaction flags (`placing`),
  motion tracker, quality; called by `ui/`, calls the port. Replaces the logic half of `Board`.
- Three adapter: everything that touches `three`, shadows (`autoUpdate=false` +
  manual updates stay here), fog application, instancing, raycasting, perf counters.

## Risks
- **Silent visual regressions.** Only software GPU is available here. Mitigation: baseline
  screenshots and `stats()` counters before T1, compare after each phase; final check by
  the owner on a real GPU.
- **Hidden coupling in `board.ts`** (shared flags `dirty`, `shadowAt`, `wasMoving`,
  `key`, `pieceKey`). Mitigation: one extraction per task, tests first where logic is pure,
  these flags stay in the adapter.
- **Vite paths when moving files** (`new Worker(new URL(...))`, `index.html` script src).
  Mitigation: move UI files in their own task and run build + `check:browser` right after.
- **Per-frame poses cost** for large crowds later. Mitigation: out of scope now; noted
  in the plan for the crowd spec.
- **Scope creep** into new visuals or gesture rewrite. Mitigation: Out of scope list in spec;
  open question 1 decides gestures before T10.
