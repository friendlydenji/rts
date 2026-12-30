import test from "node:test";
import assert from "node:assert/strict";
import { Game } from "../src/sim";
import {
  advanceResources, resourceAmount, resourceAt, resourceViews, resourcesNear, takeResource,
} from "../src/sim/systems/resources";
import { cell, climate, dist, STRIDE, Tiles, type World } from "../src/world";
import { possibleDeposits, STONE_SPACING } from "../src/world/resources";

function fixture(seed = 1): World {
  const width = 192, height = 192;
  const tiles = new Tiles(STRIDE * height);
  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++) {
      const at = cell(x, z);
      const ground = x === 32 || x === 33 ? "river"
        : x < 32 ? "meadow" : x < 96 ? "forest" : "rock";
      tiles.setGround(at, ground);
      tiles.depth[at] = ground === "river" ? 0.35 : 0;
    }
  return {
    width, height, tiles, seed, template: "akitsu", climateType: "Temperate",
    sites: [], objectives: [], capital: -1,
  };
}

function room(world: World, draw = 0.5) {
  return new Game({ seed: world.seed, template: world.template, solo: true }, () => draw, { world, fingerprint: "" });
}

test("resource patches expose distinct shoreline targets and connected forest offers more than one work point", () => {
  const world = fixture();
  const pool = cell(10, 10);
  world.tiles.setGround(pool, "river");
  world.tiles.depth[pool] = 0.35;
  const game = room(world);
  const near = resourcesNear(game, cell(37, 24), 21);
  const water = near.find((node) => node.kind === "water");
  assert.ok(water);
  assert.equal(game.world.tiles.ground(water.access), "forest");
  assert.ok(near.some((node) => node.kind === "fish" && node.at !== water.at));
  const forest = near.filter((node) => node.kind === "wood");
  assert.ok(forest.length > 2);
  assert.equal(new Set(forest.map((node) => node.at)).size, forest.length);
  assert.equal(resourceAt(game, water.id), water);
  assert.deepEqual(resourcesNear(game, pool, 0).map((node) => node.kind), ["water"]);

  const known = resourceViews(game, [[cell(37, 24), 2]], [water.id]);
  assert.ok(known.some((node) => node.id === water.id));
  assert.ok(known.every((node) => node.id === water.id || dist(cell(37, 24), node.at) <= 2));
});

test("workers compete for one reserve and renewable recovery is local to that room", () => {
  const world = fixture();
  const first = room(world), second = room(world);
  const [wood, other] = resourcesNear(first, cell(63, 24), 20).filter((node) => node.kind === "wood");
  assert.ok(wood && other);
  assert.equal(takeResource(first, wood, wood.capacity - 1), wood.capacity - 1);
  assert.equal(takeResource(first, wood, 2), 1);
  assert.equal(takeResource(first, wood, 2), 0);
  assert.equal(resourceAmount(first, other), other.capacity);
  assert.equal(resourceAmount(second, wood), wood.capacity);
  first.time = 1000;
  advanceResources(first);
  assert.equal(resourceAmount(first, wood), wood.capacity);
  assert.equal(first.forest.get(wood.at), undefined);
});

test("a sustained drought dries a low-yield water point and wet weather restores it", () => {
  const world = fixture();
  const game = room(world);
  const nodes = resourcesNear(game, cell(32, 170), 20).filter((node) => node.kind === "water");
  let dry: { node: (typeof nodes)[number]; time: number } | undefined;
  for (const node of nodes) {
    let drought = 0;
    for (let time = 0; time < 17000; time += 10) {
      drought = climate(world, node.at, time) === "Drought" ? drought + 10 : 0;
      const loss = 0.14 + 0.055 * (node.at % 5);
      if (drought * loss >= node.capacity) {
        dry = { node, time: time + 10 };
        break;
      }
    }
    if (dry) break;
  }
  assert.ok(dry, "fixture has an extended drought");
  game.time = dry.time;
  assert.equal(resourceAmount(game, dry.node), 0);
  for (; game.time < dry.time + 500 && resourceAmount(game, dry.node) === 0; game.time += 10) {}
  assert.ok(resourceAmount(game, dry.node) > 0);
});

test("stone generation is seeded and depletion replaces the exhausted deposit at a spaced location", () => {
  const world = fixture();
  const game = room(world);
  const start = resourcesNear(game, cell(96, 96), 384).filter((node) => node.kind === "stone");
  const duplicate = resourcesNear(room(fixture()), cell(96, 96), 384).filter((node) => node.kind === "stone");
  assert.deepEqual(start, duplicate);
  const otherRoom = resourcesNear(room(world, 0.2), cell(96, 96), 384).filter((node) => node.kind === "stone");
  assert.notDeepEqual(start, otherRoom);
  assert.notDeepEqual(possibleDeposits(world), possibleDeposits(fixture(2)));
  assert.ok(start.length);
  const first = start[0];
  assert.equal(takeResource(game, first, first.capacity + 1), first.capacity);
  assert.equal(resourceAmount(game, first), 0);
  const known = new Set(start.map((node) => node.id));
  game.time = 89;
  advanceResources(game);
  assert.equal(resourcesNear(game, cell(96, 96), 384).filter((node) => node.kind === "stone").length, start.length - 1);
  game.time = 180;
  advanceResources(game);
  const newSites = resourcesNear(game, cell(96, 96), 384).filter((node) => node.kind === "stone");
  assert.equal(newSites.length, start.length);
  const relocated = newSites.find((node) => !known.has(node.id));
  assert.ok(relocated);
  assert.ok(dist(first.at, relocated.at) >= STONE_SPACING);
  assert.ok(newSites.every((node) => node === relocated || dist(node.at, relocated.at) >= STONE_SPACING));
  assert.equal(resourceAmount(game, first), 0);
});
