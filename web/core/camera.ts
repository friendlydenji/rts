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

// Perspective strategy camera. Height is the vertical span at the focus plane.
export const strategyFov = 30;
export const focusHeight = 15;
export const overviewPitch = 60;

export function distanceForHeight(height: number, fov = strategyFov) {
  return height / (2 * Math.tan(fov * degrees / 2));
}

export function pitchForDistance(distance: number, fov = strategyFov) {
  const height = distance * 2 * Math.tan(fov * degrees / 2);
  const blend = (a: number, b: number) => {
    const t = Math.max(0, Math.min(1, (height - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  return 30 + 16 * blend(6, 15) + 14 * blend(15, 44);
}

/** Preserve azimuth while setting the elevation angle of the orbit. */
export function directionAtPitch(direction: Vec3, pitch: number): Vec3 {
  const yaw = Math.hypot(direction.x, direction.z) > 1e-8
    ? Math.atan2(direction.x, direction.z) : 0;
  const angle = pitch * degrees;
  return { x: Math.sin(yaw) * Math.cos(angle), y: Math.sin(angle), z: Math.cos(yaw) * Math.cos(angle) };
}

export function zoomDirection(direction: Vec3, distance: number, fov = strategyFov) {
  return directionAtPitch(direction, pitchForDistance(distance, fov));
}

export function focusOffset(fov = strategyFov, direction: Vec3 = { x: 0, y: 0, z: 1 }) {
  const distance = distanceForHeight(focusHeight, fov);
  const orbit = zoomDirection(direction, distance, fov);
  return { x: orbit.x * distance, y: orbit.y * distance, z: orbit.z * distance };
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
  direction = directionAtPitch(direction, overviewPitch);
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
