# ADR 22 · Renderer port for the browser client

## Context

The original `Board` combined Three.js drawing with snapshot interpretation, camera limits, formation motion, and selection. Testing those decisions required a browser. Moving the client to another renderer would carry the same coupling into the new engine.

## Decision

Use `RenderPort` as the boundary between `Session` and the renderer. The port carries plain scene data, poses, camera state, and pointer candidates. The Three.js adapter keeps WebGL, raycasting, OrbitControls, model animation, and the parchment chart. The minimap stays in `web/ui/`.

Keeping `Board` would retain the test dependency on the browser. Moving directly to Unity or Babylon.js would change the engine during the extraction and require separately validating rendering parity. The port provides a boundary for a future engine change.

## Consequences

Node tests can pass snapshots and input to Session through `RecordingPort`. Browser checks still verify the actual visual output and input gestures. A future renderer must implement the port and supply equivalent terrain, model, and camera behavior.

## Status

Accepted.
