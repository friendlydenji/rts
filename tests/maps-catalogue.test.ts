import assert from "node:assert/strict";
import { test } from "node:test";
import { findMapDef, gunsEnabled, maxPlayers } from "../src/mapdefs";
import { akitsu } from "../src/mapdefs/akitsu";
import { parseRecipe } from "../src/mapdefs/schema";
import { cliff, land } from "../src/settlement";
import { cell, climate, dist, makeWorld, route, seasonAt, stepOpen, xy } from "../src/world";
import { rasterizeRecipe } from "../src/world/raster";
import { packWorld } from "../src/world/transfer";

const seed = 76392;
const world = makeWorld(seed, akitsu.id);
const passable = (at: number) => land(world, at);

test("Akitsu has eight seats and the same portable terrain on repeated generation", () => {
  assert.equal(findMapDef(akitsu.id), akitsu);
  assert.deepEqual([world.width, world.height], [1536, 2304]);
  assert.equal(maxPlayers(world.template, 1536), 8);
  assert.equal(maxPlayers(world.template, 384), 0);
  assert.equal(gunsEnabled(world), true);
  assert.equal(world.sites.length, 12);
  assert.equal(new Set(world.sites.map(({ at }) => at)).size, 12);
  assert.equal(world.objectives.length, 7);
  assert.equal(new Set(world.objectives).size, 7);
  assert.equal(world.capital, world.objectives[0]);
  assert.ok(world.sites.every(({ at }) => passable(at)));
  assert.ok(world.objectives.every(passable));
  assert.deepEqual(parseRecipe(JSON.parse(JSON.stringify(akitsu.recipe))), akitsu.recipe);
  assert.throws(() => parseRecipe({ ...akitsu.recipe, relief: { width: 3, height: 2, samples: "QQ==" } }),
    /recipe\.relief\.samples/);
  assert.equal(packWorld(makeWorld(seed, akitsu.id)).fingerprint, packWorld(world).fingerprint);
  const half = rasterizeRecipe(akitsu, { seed, size: { width: 512, height: 768 } }).world;
  assert.deepEqual(half.sites.map(({ name }) => name), world.sites.map(({ name }) => name));
  assert.ok(half.sites.every(({ at }) => land(half, at)));
});

test("each Akitsu objective is reachable from a founding site on its island", () => {
  for (const [index, objective] of world.objectives.entries()) {
    const candidates = [...world.sites].sort((a, b) => dist(a.at, objective) - dist(b.at, objective));
    assert.ok(candidates.some(({ at }) =>
      route(world, at, objective, { blocked: (cell) => !passable(cell) }) !== null),
    akitsu.recipe.objectives[index].name);
  }
});

test("Kantō marches use legal diagonals and Usui crosses the highland corridor", () => {
  const [start, goal] = world.sites;
  assert.equal(start.name, "Kumagaya");
  assert.equal(goal.name, "Takasaki");
  const march = route(world, start.at, goal.at, { blocked: (at) => !passable(at) });
  assert.ok(march?.length);
  assert.ok(march.some((at, i) => {
    const from = xy(i ? march[i-1] : start.at), to = xy(at);
    return from.x !== to.x && from.z !== to.z;
  }));
  assert.ok(march.every((at, i) => stepOpen(i ? march[i-1] : start.at, at, passable)));
  const [u, v] = akitsu.recipe.passes[0];
  const x = Math.round(u * (world.width - 1)), z = Math.round(v * (world.height - 1));
  const through = route(world, cell(x-16,z-8), cell(x+16,z+8), { blocked: (at) => !passable(at) });
  assert.ok(through?.includes(cell(x,z)));
  const highland = Array.from({ length: 41 * 41 }, (_, i) => cell(x - 30 + i % 41, z - 30 + Math.floor(i / 41)));
  assert.ok(highland.some((at) => cliff(world, at)), "the corridor is beside impassable high ground");
});

test("Tsugaru Strait connects sea routes and separates the islands on land", () => {
  const aomori = world.sites.find(({ name }) => name === "Aomori");
  assert.ok(aomori);
  const hakodate = world.objectives[1];
  assert.equal(akitsu.recipe.objectives[1].name, "Hakodate");
  assert.equal(route(world, aomori.at, hakodate), null);
  const from = cell(644,608), to = cell(710,650);
  const sea = route(world, from, to, { sea: true });
  assert.equal(world.tiles.ground(from), "river");
  assert.ok(sea?.length);
  assert.ok(sea.every((at) => world.tiles.ground(at) === "river"));
  assert.equal(sea.at(-1), to);
});

test("Akitsu separates the season clock from annual aging and seeds sustained regional events", () => {
  assert.deepEqual([0, 300, 600, 900, 1200].map((t) => seasonAt(world, t).name),
    ["Spring", "Summer", "Autumn", "Winter", "Spring"]);
  for (const { weather, index } of [
    { weather: "Drought", index: 10 }, { weather: "Blizzard", index: 2 },
  ] as const) {
    const site = world.sites[index].at;
    const time = Array.from({ length: 6_000 }, (_, t) => t).find((t) => climate(world, site, t) === weather);
    assert.ok(time !== undefined, `${weather} should start at ${world.sites[index].name}`);
    assert.equal(climate(world, site, time + 299), weather);
    assert.notEqual(climate(world, site, time + 300), weather);
  }
});
