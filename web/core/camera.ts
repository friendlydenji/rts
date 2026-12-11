import type { CameraState } from "../render/port";
import type { Vec3 } from "./types";

type MapSize = Readonly<{ width: number; height: number }>;
type Framing = MapSize & Readonly<{ elevation: number; fov: number; aspect: number }>;
const degrees = Math.PI / 180;

const dot = (a: Vec3, b: Vec3) => a.x * b.x + a.y * b.y + a.z * b.z;

function normalized(v: Vec3): Vec3 {
  const scale = 1 / (Math.sqrt(dot(v, v)) || 1);
  return { x: v.x * scale, y: v.y * scale, z: v.z * scale };
}

export function nearLimit(fov: number) {
  return 2.1 / (2 * Math.tan(fov * degrees / 2) * 0.65);
}

export function mapLimit(map: Framing, direction: Vec3) {
  const halfX = (map.width + 2) / 2, halfZ = (map.height + 2) / 2;
  const height = map.elevation + 0.25;
  const right = normalized({ x: direction.z, y: 0, z: -direction.x });
  const up = {
    x: direction.y * right.z - direction.z * right.y,
    y: direction.z * right.x - direction.x * right.z,
    z: direction.x * right.y - direction.y * right.x,
  };
  const span = Math.tan(map.fov * degrees / 2) * 0.9;
  let distance = 0;
  for (const x of [-halfX, halfX])
    for (const z of [-halfZ, halfZ])
      for (const y of [-1, height]) {
        const corner = { x, y, z };
        distance = Math.max(
          distance,
          dot(corner, direction) + Math.abs(dot(corner, up)) / span,
          dot(corner, direction) + Math.abs(dot(corner, right)) / (span * map.aspect),
        );
      }
  return distance;
}

export function cameraRange(map: Framing) {
  const radius = Math.hypot((map.width + 2) / 2, map.elevation + 0.25, (map.height + 2) / 2);
  const span = Math.tan(map.fov * degrees / 2) * 0.9 * Math.min(1, map.aspect);
  const framingDistance = radius * Math.hypot(1, 1 / span);
  return { distance: Math.max(3500, framingDistance), far: Math.max(3500, radius * 2 + framingDistance) };
}

export function overview(map: Framing, camera: CameraState): CameraState {
  const { position, target } = camera;
  let direction = normalized({
    x: position.x - target.x,
    y: position.y - target.y,
    z: position.z - target.z,
  });
  if (!Number.isFinite(direction.x) || direction.y < 0.1)
    direction = normalized({ x: 0.55, y: 0.65, z: 0.55 });
  const distance = mapLimit(map, direction);
  return {
    position: { x: direction.x * distance, y: direction.y * distance, z: direction.z * distance },
    target: { x: 0, y: 0, z: 0 },
  };
}

export function translate(map: MapSize, camera: CameraState, delta: Vec3): CameraState {
  const { position, target } = camera;
  const halfX = map.width / 2, halfZ = map.height / 2;
  const next = {
    x: Math.max(-halfX, Math.min(halfX, target.x + delta.x)),
    y: target.y + delta.y,
    z: Math.max(-halfZ, Math.min(halfZ, target.z + delta.z)),
  };
  return {
    position: {
      x: position.x + (next.x - target.x),
      y: position.y + (next.y - target.y),
      z: position.z + (next.z - target.z),
    },
    target: next,
  };
}
