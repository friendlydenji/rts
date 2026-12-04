import assert from "node:assert/strict";
import test from "node:test";
import { loadMap } from "../src/net/maps";
import { generateMap, mapKey } from "../src/world/transfer";
import { makeWorld } from "../src/world";

test("worker and local generator agree on playable tiles, row padding and map metadata", async () => {
  const spec = { seed: 91, template: "Frost Valley", mapSize: 384 };
  const first = loadMap(spec);
  assert.equal(
    loadMap({ ...spec }),
    first,
    "Concurrent identical requests share the job",
  );
  const loaded = await first;
  assert.equal(await loadMap(spec), loaded, "Completed map is cached");
  const generated = makeWorld(spec.seed, spec.template, spec.mapSize);
  const { tiles, ...metadata } = loaded.world;
  const { tiles: expected, ...expectedMetadata } = generated;
  assert.deepEqual(metadata, expectedMetadata);
  assert.equal(tiles.length, expected.length);
  for (let i = 0; i < expected.length; i++) {
    const a = tiles[i],
      b = expected[i];
    if (
      a.ground !== b.ground ||
      a.depth !== b.depth ||
      a.elevation !== b.elevation ||
      a.fertility !== b.fertility
    )
      assert.fail("Map transfer changed tile " + i);
  }
  assert.equal(loaded.fingerprint, generateMap(spec).fingerprint);
  const other = { ...spec, seed: spec.seed + 1 };
  assert.notEqual((await loadMap(other)).fingerprint, loaded.fingerprint);
  assert.notEqual(mapKey(spec), mapKey({ ...spec, template: "River Basin" }));
  assert.notEqual(mapKey(spec), mapKey({ ...spec, mapSize: 768 }));
});
