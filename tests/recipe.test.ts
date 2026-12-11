import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { MAP_IDS, mapDef } from "../src/mapdefs";
import { recipeFixture } from "../src/mapdefs/recipe-fixture";
import data from "../src/mapdefs/recipe-fixture.recipe.json";
import { parseRecipe } from "../src/mapdefs/schema";
import { land } from "../src/settlement";
import { cell, STRIDE } from "../src/world/model";
import { rasterizeRecipe } from "../src/world/raster";
import { generateMap, mapDimensions } from "../src/world/transfer";

const seed = 76392;
const spec = { seed, template: recipeFixture.id, mapSize: recipeFixture.size.width };
const { world, channels } = rasterizeRecipe(recipeFixture, { seed });
const { tiles, width, height } = world;
const at = (x: number, z: number) => cell(Math.round(x * (width - 1)), Math.round(z * (height - 1)));

test("all checked-in recipes conform to the portable format", () => {
  const folder = new URL("../src/mapdefs/", import.meta.url);
  const files = readdirSync(folder).filter((file) => file.endsWith(".recipe.json"));
  assert.ok(files.length > 0);
  for (const file of files) {
    const recipe = parseRecipe(JSON.parse(readFileSync(new URL(file, folder), "utf8")));
    assert.equal(file, `${recipe.id}.recipe.json`);
  }
});

test("strict validation points to the invalid field", () => {
  assert.throws(() => parseRecipe({ ...data, tileSize: 256 }), /recipe\.tileSize.*unknown/);
  assert.throws(() => parseRecipe({ ...data, version: 2 }), /recipe\.version/);
  assert.throws(() => parseRecipe({
    ...data, land: [{ points: [[0, 0], [1, 0], [0, 1]], pixelColor: "#fff" }],
  }), /recipe\.land\[0\]\.pixelColor/);
  assert.throws(() => parseRecipe({
    ...data, sites: [{ name: "Bad site", at: [512, 0.45] }],
  }), /recipe\.sites\[0\]\.at\[0\]/);
  assert.throws(() => parseRecipe({
    ...data, rivers: [{ points: [[0.5, 0.5], [0.5, 0.5]], width: 0.1, fords: [] }],
  }), /recipe\.rivers\[0\]\.points/);
  assert.throws(() => parseRecipe({
    ...data, biomes: [{ zone: "missing", forest: 0.5, rock: 0.2 }],
  }), /recipe\.biomes\[0\]\.zone/);
});

test("the fixture resolves through map generation and repeats its packed fingerprint", () => {
  assert.equal(mapDef(recipeFixture.id), recipeFixture);
  assert.ok(MAP_IDS.every((id) => id !== String(recipeFixture.id)));
  assert.deepEqual(mapDimensions(spec), { width: 64, height: 96 });
  const first = generateMap(spec);
  const repeat = generateMap(spec);
  const alternate = generateMap({ ...spec, seed: seed + 1 });
  assert.equal(first.metadata.width, 64);
  assert.equal(first.metadata.height, 96);
  assert.equal(first.fingerprint, repeat.fingerprint);
  assert.deepEqual(first.data, repeat.data);
  assert.notEqual(first.fingerprint, alternate.fingerprint);
  assert.deepEqual(first.metadata.sites, alternate.metadata.sites);
  assert.deepEqual(first.metadata.objectives, alternate.metadata.objectives);
  assert.equal(tiles.length, height * STRIDE);
});

test("a coast grades from deep water through a beach to dry land", () => {
  const ocean = at(0.02, 0.6), shore = at(0.09, 0.6);
  assert.equal(tiles.ground(ocean), "river");
  assert.ok(tiles.depth[ocean] > tiles.depth[shore]);
  assert.equal(tiles.ground(at(0.11, 0.6)), "beach");
  assert.equal(tiles.depth[at(0.18, 0.6)], 0);
});

test("ridge height drops into the pass and falls away from the ridge", () => {
  const crest = tiles.elevation[at(0.34, 0.26)];
  assert.ok(crest > 2 * tiles.elevation[at(0.34, 0.48)]);
  assert.ok(crest > 3 * tiles.elevation[at(0.16, 0.26)]);
  assert.equal(land(world, at(0.34, 0.26)), false);
  assert.equal(land(world, at(0.34, 0.48)), true);
});

test("a river cuts its channel and the ford crosses the banks", () => {
  const river = at(0.72, 0.35), ford = at(0.72, 0.57);
  assert.equal(tiles.ground(river), "river");
  assert.equal(channels[river], 255);
  assert.equal(tiles.ground(ford), "bridge");
  assert.equal(channels[ford], 255);
  assert.equal(tiles.depth[at(0.75, 0.57)], 0);
});

test("the lake fills its polygon independently of the river mask", () => {
  const centre = at(0.54, 0.37);
  assert.equal(tiles.ground(centre), "river");
  assert.ok(tiles.depth[centre] > 0);
  assert.equal(channels[centre], 0);
  assert.equal(tiles.depth[at(0.62, 0.37)], 0);
});

test("authored sites use the shared resource pattern on dry land", () => {
  const [site] = world.sites;
  assert.equal(tiles.ground(site.at), "meadow");
  assert.equal(tiles.ground(site.water), "river");
  assert.equal(tiles.ground(site.wood), "forest");
  assert.equal(tiles.ground(site.stone), "rock");
  assert.equal(tiles.ground(site.forage), "field");
  assert.notEqual(tiles.ground(world.capital), "river");
  const flooded = { ...recipeFixture, recipe: { ...recipeFixture.recipe, sites: [
    { name: "Lake town", at: [0.54, 0.37] as const },
  ] } };
  assert.throws(() => rasterizeRecipe(flooded, { seed }), /sites\[0\]\.at.*dry/);
});
