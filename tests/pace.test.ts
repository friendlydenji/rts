import assert from "node:assert/strict";
import { test } from "node:test";
import { MAP_DEFS, mapDef, paceOf, type MapDef } from "../src/mapdefs";
import {
  MAP_SIZES,
  STRIDE,
  TEMPLATES,
  makeWorld,
  sizeScale,
  stepSeconds,
} from "../src/world";

test("legacy maps scale their pace with the map width", () => {
  for (const template of TEMPLATES)
    for (const size of MAP_SIZES) {
      const world = makeWorld(11, template, size);
      assert.equal(mapDef(template).pace, "scaled");
      assert.equal(paceOf(world), size / 384);
      assert.equal(paceOf(world), sizeScale(world));
    }
});

test("a fixed pace ignores the map width, so a bigger map means longer marches", () => {
  const world = { template: "River Basin", width: 1024 };
  const fixed: MapDef = { ...MAP_DEFS["River Basin"], pace: 1 };
  assert.equal(paceOf(world, fixed), 1);
  assert.equal(paceOf(world), 1024 / 384);
  assert.ok(Math.abs(paceOf(world) / paceOf(world, fixed) - 2.667) < 0.001);
});

test("a step costs the time the pace implies, in proportion to the map width on legacy maps", () => {
  const small = makeWorld(5, "River Basin", 384),
    big = makeWorld(5, "River Basin", 768);
  // A level or downhill step between two meadow cells has no climbing penalty.
  const find = (w: typeof small) => {
    for (let z = 20; z < w.height - 20; z++)
      for (let x = 20; x < w.width - 20; x++) {
        const a = z * STRIDE + x,
          b = a + 1;
        if (
          w.tiles.ground(a) === "meadow" &&
          w.tiles.ground(b) === "meadow" &&
          w.tiles.elevation[b] <= w.tiles.elevation[a]
        )
          return [a, b] as const;
      }
  };
  const a = find(small),
    b = find(big);
  assert.ok(a && b, "both maps have a level meadow step");
  const slow = stepSeconds(small, a![0], a![1], false, "Clear");
  const fast = stepSeconds(big, b![0], b![1], false, "Clear");
  assert.ok(Math.abs(slow / fast - 2) < 1e-9);
});
