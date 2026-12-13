import assert from "node:assert/strict";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import { compressedTerrain, loadMap } from "../src/net/maps";
import {
  PACK_FORMAT,
  generateMap,
  mapKey,
  packWorld,
  packedLength,
  unpackMap,
} from "../src/world/transfer";
import { STRIDE, Tiles, cell, makeWorld, type World } from "../src/world";

process.env.MARCHWATER_GENERATE_MAPS = "1";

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

test("a tile costs 13 bytes and the packed map starts with its format byte", () => {
  const world = makeWorld(5, "River Basin", 384);
  const { tiles } = world;
  assert.equal(
    tiles.kind.byteLength +
      tiles.elevation.byteLength +
      tiles.fertility.byteLength +
      tiles.depth.byteLength,
    tiles.length * 13,
  );
  const packed = packWorld(world);
  assert.equal(packed.data.byteLength, packedLength(384, 384));
  assert.equal(new Uint8Array(packed.data)[0], PACK_FORMAT);
});

test("a rectangular world survives packing, keeps its padding, and rejects foreign data", async () => {
  const width = 100,
    height = 60;
  const tiles = new Tiles(height * STRIDE);
  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++) {
      const at = cell(x, z);
      tiles.kind[at] = (x * 3 + z) % 6;
      tiles.elevation[at] = x * 0.25 - z * 0.5;
      tiles.fertility[at] = 0.75 + ((x + z) % 7) / 10;
      tiles.depth[at] = (x % 5) / 4;
    }
  const world: World = {
    width,
    height,
    seed: 3,
    template: "Fixture",
    climateType: "Temperate",
    tiles,
    sites: [],
    objectives: [cell(10, 10)],
    capital: cell(10, 10),
  };
  const packed = packWorld(world);
  assert.equal(packed.data.byteLength, packedLength(width, height));
  const { world: back, fingerprint } = await unpackMap(packed);
  assert.equal(fingerprint, packed.fingerprint);
  assert.equal(back.width, width);
  assert.equal(back.height, height);
  assert.equal(back.tiles.length, height * STRIDE);
  for (let i = 0; i < tiles.length; i++) {
    if (i % STRIDE < width) {
      assert.equal(back.tiles.kind[i], tiles.kind[i]);
      assert.equal(back.tiles.elevation[i], tiles.elevation[i]);
      assert.equal(back.tiles.fertility[i], tiles.fertility[i]);
      assert.equal(back.tiles.depth[i], tiles.depth[i]);
    } else {
      // Padding keeps the Tiles defaults: open water, flat, no fertility.
      assert.equal(back.tiles.ground(i), "river");
      assert.equal(back.tiles.elevation[i], 0);
      assert.equal(back.tiles.fertility[i], 0);
      assert.equal(back.tiles.depth[i], 1);
    }
  }
  const bad = { ...packed, data: packed.data.slice(0) };
  new Uint8Array(bad.data)[0] = PACK_FORMAT + 1;
  await assert.rejects(unpackMap(bad), /Unsupported terrain format/);
  await assert.rejects(
    unpackMap({ ...packed, data: packed.data.slice(0, packed.data.byteLength - 1) }),
    /Unsupported terrain format/,
  );
});
