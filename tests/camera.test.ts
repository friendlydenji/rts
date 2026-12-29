import assert from "node:assert/strict";
import test from "node:test";
import { cameraRange, mapLimit, nearLimit, overview, translate, distanceForHeight, pitchForDistance, zoomDirection, focusOffset, strategyFov, overviewPitch } from "../web/core/camera";

const map = { width: 384, height: 256, elevation: 18, fov: 36, aspect: 1.6 };
const target = { x: 180, y: 4, z: -120 };
const position = { x: 210, y: 40, z: -88 };
const close = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);

test("translation clamps at both map edges while keeping the camera offset", () => {
  const next = translate(map, { target, position }, { x: 80, y: 3, z: -90 });
  assert.deepEqual(next.target, { x: 192, y: 7, z: -128 });
  assert.deepEqual(next.position, { x: 222, y: 43, z: -96 });
  const opposite = translate(map, next, { x: -800, y: 0, z: 800 });
  assert.deepEqual(opposite.target, { x: -192, y: 7, z: 128 });
  assert.deepEqual(opposite.position, { x: -162, y: 43, z: 160 });
});

test("near and far zoom limits respond to the camera projection and map extent", () => {
  close(nearLimit(90), 2.1 / 1.3);
  assert.ok(nearLimit(36) > nearLimit(60));
  const direction = { x: 0, y: 0.6, z: 0.8 };
  const distance = mapLimit(map, direction);
  assert.ok(distance > map.width / 2);
  assert.ok(mapLimit({ ...map, width: 768 }, direction) > distance);
  assert.ok(mapLimit({ ...map, aspect: 0.55 }, direction) > distance);
  assert.ok(mapLimit({ ...map, elevation: 120 }, direction) > distance);
});

test("overview recenters the map, keeps a usable angle and repairs a level view", () => {
  const down = overview(map, { target, position });
  assert.deepEqual(down.target, { x: 0, y: 0, z: 0 });
  close(Math.atan2(down.position.y, Math.hypot(down.position.x, down.position.z)) * 180 / Math.PI, overviewPitch);
  close(down.position.z / down.position.x, 32 / 30);
  const repaired = overview(map, { target, position: { ...position, y: target.y } });
  assert.ok(repaired.position.y > 0);
  close(repaired.position.x, repaired.position.z);
  const length = Math.hypot(repaired.position.x, repaired.position.y, repaired.position.z);
  close(length, mapLimit(map, {
    x: repaired.position.x / length, y: repaired.position.y / length,
    z: repaired.position.z / length,
  }));
});


test("overview fits the actual rectangle and expands the projection range for large maps", () => {
  const direction = { x: 0, y: 0.6, z: 0.8 };
  const large = { ...map, width: 1536, height: 1280, elevation: 200, aspect: 0.6 };
  assert.ok(mapLimit(map, direction) < mapLimit({ ...map, height: map.width }, direction));
  const { distance, far } = cameraRange(large);
  assert.ok(distance >= mapLimit(large, direction));
  assert.ok(far >= distance + Math.hypot(large.width, large.height));
  assert.equal(cameraRange(map).far, 3500);
});


test("strategy zoom gradually tilts from character view to terrain overview while retaining yaw", () => {
  for (const [height, pitch] of [[6, 30], [15, 46], [44, 60]]) {
    close(pitchForDistance(distanceForHeight(height)), pitch);
    const direction = zoomDirection({ x: 3, y: 2, z: 4 }, distanceForHeight(height), strategyFov);
    close(Math.hypot(direction.x, direction.y, direction.z), 1);
    close(direction.x / direction.z, 3 / 4);
    close(Math.atan2(direction.y, Math.hypot(direction.x, direction.z)) * 180 / Math.PI, pitch);
  }
  let last = 0;
  for (let height = 1; height <= 60; height += .25) {
    const pitch = pitchForDistance(distanceForHeight(height));
    assert.ok(pitch >= last && pitch <= 60);
    last = pitch;
  }
  const center = focusOffset();
  close(Math.hypot(center.x, center.y, center.z), distanceForHeight(15));
  close(center.x, 0);
});
