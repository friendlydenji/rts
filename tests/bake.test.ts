import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, type TestContext } from "node:test";
import { fileURLToPath } from "node:url";
import { recipeFixture } from "../src/mapdefs/recipe-fixture";
import { land } from "../src/settlement";
import { cell, xy } from "../src/world/model";
import { rasterizeRecipe } from "../src/world/raster";

const root = fileURLToPath(new URL("../", import.meta.url));
const seed = 76392;
const layers = ["water", "river", "forest", "rock", "beach", "buildable"] as const;
const names = ["bake.json", "height16.raw", ...layers.map((layer) => `${layer}.raw`)].sort();

function temp(t: TestContext) {
  const folder = mkdtempSync(join(tmpdir(), "marchwater-bake-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return folder;
}

function run(...args: string[]) {
  return spawnSync(process.execPath, ["--import", "tsx", "scripts/bake.ts", ...args], {
    cwd: root, encoding: "utf8",
  });
}

function bake(folder: string, width: number, height: number, mapSeed = seed) {
  const result = run(recipeFixture.id, "--size", `${width}x${height}`, "--seed", String(mapSeed), "--out", folder);
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.deepEqual(readdirSync(folder).sort(), names);
}

for (const size of [{ width: 129, height: 129 }, { width: 96, height: 160 }]) {
  test(`bake exports north-first raster data and metadata at ${size.width}x${size.height}`, (t) => {
    const folder = join(temp(t), "baked map");
    const { width, height } = size;
    bake(folder, width, height);
    const { world, channels } = rasterizeRecipe(recipeFixture, { seed, size });
    const { tiles } = world;
    const metadata = JSON.parse(readFileSync(join(folder, "bake.json"), "utf8"));
    const heights = readFileSync(join(folder, "height16.raw"));
    const buffers = layers.map((layer) => readFileSync(join(folder, `${layer}.raw`)));
    assert.equal(heights.length, width * height * 2);
    for (const buffer of buffers) assert.equal(buffer.length, width * height);
    assert.equal(metadata.width, width);
    assert.equal(metadata.height, height);
    assert.equal(metadata.seed, seed);
    assert.equal(metadata.mapId, recipeFixture.id);
    assert.equal(metadata.recipeVersion, 1);
    assert.equal(metadata.seaLevel, recipeFixture.recipe.seaLevel);
    assert.equal(metadata.seaLevelHeight, 0);
    assert.deepEqual(metadata.zones, recipeFixture.recipe.zones);
    assert.deepEqual(metadata.sites.map((site: { pixel: unknown; normalized: unknown }) => [site.pixel, site.normalized]),
      world.sites.map(({ at }, i) => [xy(at), recipeFixture.recipe.sites[i].at]));
    assert.deepEqual(metadata.objectives, world.objectives.map((at, i) => ({
      name: recipeFixture.recipe.objectives[i].name, normalized: recipeFixture.recipe.objectives[i].at,
      pixel: xy(at), capital: at === world.capital,
    })));

    const { min, max } = metadata.heightRange;
    let rawMin = 65535, rawMax = 0, sourceMin = Infinity, sourceMax = -Infinity;
    for (let z = 0; z < height; z++)
      for (let x = 0; x < width; x++) {
        const at = cell(x, z), offset = z * width + x;
        const raw = heights.readUInt16LE(offset * 2);
        rawMin = Math.min(rawMin, raw);
        rawMax = Math.max(rawMax, raw);
        const elevation = tiles.elevation[at];
        sourceMin = Math.min(sourceMin, elevation);
        sourceMax = Math.max(sourceMax, elevation);
        const unit = (max - min) / 65535;
        assert.ok(Math.abs(elevation - (min + raw * unit)) <= unit / 2 + 1e-9);
        const ground = tiles.ground(at);
        const expected = [tiles.depth[at] > 0, channels[at] !== 0,
          ground === "forest", ground === "rock", ground === "beach", land(world, at)];
        for (const [i, buffer] of buffers.entries()) assert.equal(buffer[offset], expected[i] ? 255 : 0);
      }
    assert.deepEqual({ min: sourceMin, max: sourceMax }, metadata.heightRange);
    assert.deepEqual([rawMin, rawMax], [0, 65535]);
  });
}

test("baking the same seed twice produces identical files", (t) => {
  const folder = temp(t);
  const first = join(folder, "first"), second = join(folder, "second"), other = join(folder, "other");
  bake(first, 129, 129);
  bake(second, 129, 129);
  bake(other, 129, 129, seed + 1);
  for (const name of names)
    assert.deepEqual(readFileSync(join(first, name)), readFileSync(join(second, name)), name);
  assert.notDeepEqual(readFileSync(join(first, "height16.raw")), readFileSync(join(other, "height16.raw")));
});

test("invalid requests fail before publishing any output", (t) => {
  const folder = temp(t), out = join(folder, "output");
  const cases = [
    ["recipe-fixture", "32x129", "4", /at least 33/],
    ["recipe-fixture", "2049x129", "4", /width 2049.*1536/],
    ["recipe-fixture", "33x2147483647", "4", /height 2147483647/],
    ["recipe-fixture", "129x129.5", "4", /WxH/],
    ["recipe-fixture", "129x129", "nope", /--seed/],
    ["River Basin", "129x129", "4", /No authored recipe/],
  ] as const;
  for (const [id, size, value, message] of cases) {
    const result = run(id, "--size", size, "--seed", value, "--out", out);
    assert.equal(result.status, 1);
    assert.match(result.stderr, message);
  }
  assert.deepEqual(readdirSync(folder), []);
});

test("refusing to replace an existing export keeps its files and removes staging", (t) => {
  const folder = temp(t), output = join(folder, "existing");
  bake(output, 129, 129);
  const original = readFileSync(join(output, "bake.json"));
  writeFileSync(join(output, "keep.txt"), "keep");
  const result = run(recipeFixture.id, "--size", "129x129", "--seed", "1", "--out", output);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /unused or empty/);
  assert.deepEqual(readFileSync(join(output, "bake.json")), original);
  assert.equal(readFileSync(join(output, "keep.txt"), "utf8"), "keep");
  assert.deepEqual(readdirSync(folder), ["existing"]);
});
