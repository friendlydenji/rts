import assert from "node:assert/strict";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import { compressedTerrain, loadMap } from "../src/net/maps";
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
    if (
      tiles.kind[i] !== expected.kind[i] ||
      tiles.depth[i] !== expected.depth[i] ||
      tiles.elevation[i] !== expected.elevation[i] ||
      tiles.fertility[i] !== expected.fertility[i]
    )
      assert.fail("Map transfer changed tile " + i);
  }
  assert.equal(loaded.fingerprint, generateMap(spec).fingerprint);
  const other = { ...spec, seed: spec.seed + 1 };
  assert.notEqual((await loadMap(other)).fingerprint, loaded.fingerprint);
  assert.notEqual(mapKey(spec), mapKey({ ...spec, template: "River Basin" }));
  assert.notEqual(mapKey(spec), mapKey({ ...spec, mapSize: 768 }));
});

test("the terrain download is compressed once and decompresses to the packed bytes", async () => {
  const { packed } = await loadMap({
    seed: 91,
    template: "Frost Valley",
    mapSize: 384,
  });
  const first = compressedTerrain(packed);
  assert.equal(
    compressedTerrain(packed),
    first,
    "Concurrent requests share one compression",
  );
  const body = await first;
  assert.ok(
    body.length < packed.data.byteLength,
    "Compression shrinks the download",
  );
  assert.ok(
    Buffer.from(packed.data).equals(gunzipSync(body)),
    "Decompressed bytes match the map",
  );
});
