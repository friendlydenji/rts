import assert from "node:assert/strict";
import { test } from "node:test";
import { findMapDef, gunsEnabled, maxPlayers } from "../src/mapdefs";
import { akitsu } from "../src/mapdefs/akitsu";
import { parseRecipe } from "../src/mapdefs/schema";
import { Game } from "../src/sim";
import { cliff, land } from "../src/settlement";
import { cell, climate, dist, makeWorld, route, seasonAt, STRIDE, stepOpen, stepSeconds, xy, type World } from "../src/world";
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
  assert.equal(world.objectives.length, 8);
  assert.equal(new Set(world.objectives).size, 8);
  assert.equal(world.capital, world.objectives[0]);
  assert.ok(world.sites.every(({ at }) => passable(at)));
  assert.ok(world.objectives.every(passable));
  assert.deepEqual(parseRecipe(JSON.parse(JSON.stringify(akitsu.recipe))), akitsu.recipe);
  assert.throws(() => parseRecipe({ ...akitsu.recipe, biomes: [{ ...akitsu.recipe.biomes[0], forestSeed: -1 }] }), /recipe\.biomes\[0\]\.forestSeed/);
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

function assertShikokuObjective(candidate: World) {
  const start = candidate.sites.find(site => site.name === "Matsuyama")!;
  const goal = candidate.objectives[akitsu.recipe.objectives.findIndex(objective => objective.name === "Shikoku Watchpoint")];
  assert.ok(goal !== candidate.capital && land(candidate, goal));
  const path = route(candidate, start.at, goal, { blocked: at => !land(candidate, at) });
  assert.ok(path?.length, "Matsuyama must reach its objective on land");
  let seconds = 0, from = start.at;
  for (const next of path) {
    assert.ok(stepOpen(from, next, at => land(candidate, at)));
    seconds += stepSeconds(candidate, from, next, false, "Clear");
    from = next;
  }
  assert.ok(seconds >= 25 && seconds <= 65, `Shikoku march took ${seconds}s`);
  assert.ok(candidate.sites.every(site => dist(site.at, goal) > 16), "objective stays outside the starting clearings");
  return goal;
}

test("every Akitsu founding site can reach a strategic objective on land", () => {
  assertShikokuObjective(world);
  for (const site of world.sites) {
    assert.ok(world.objectives.some(goal => route(world, site.at, goal, { blocked: at => !land(world, at) }) !== null), site.name);
  }
});

test("Matsuyama can march to the watchpoint, capture it and score through the normal campaign rules", () => {
  const goal = assertShikokuObjective(world);
  const game = new Game({ seed, population: 24, mode: "Territorial Control" }, () => .8, { world, fingerprint: "" });
  const realm = game.add("M", "Matsuyama");
  const opponent = game.add("A", "Alder");
  game.action("M", { op: "claim", site: world.sites.findIndex(site => site.name === "Matsuyama") });
  game.action("A", { op: "claim", site: 0 });
  game.action("M", { op: "start" });
  for (const soldier of realm.people.slice(0, 8)) soldier.job = soldier.trade = "Infantry";
  realm.stock.food = realm.stock.water = opponent.stock.food = opponent.stock.water = 1000;
  game.action("M", { op: "dispatch", kind: "Army", job: "Infantry", n: 8, food: 20, water: 28, at: goal });
  while (game.time < 150 && game.owners.get(goal) !== "M") game.tick();
  assert.equal(game.owners.get(goal), "M");
  assert.equal(game.owners.has(world.capital), false);
  assert.equal(realm.score, 0);
  while (game.time < 300) game.tick();
  assert.equal(realm.score, 1);
  assert.equal(new Map(game.view("M").realm!.control).get(goal), "M");
  assert.equal(game.ended, false);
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
  const from = cell(250, 760), to = cell(1100, 540);
  const sea = route(world, from, to, { sea: true });
  assert.equal(world.tiles.ground(from), "river");
  assert.ok(sea?.length);
  assert.ok(sea.length < 1.3 * (xy(to).x - xy(from).x), "ships pass through the strait, not around the island");
  assert.ok(sea.every((at) => world.tiles.ground(at) === "river"));
  assert.equal(sea.at(-1), to);
});

/** Orthogonally connected regions of the cells that `open` accepts, largest first. */
function regions(open: (at: number) => boolean, terrain = world) {
  const label = new Int32Array(terrain.tiles.length);
  const found: number[][] = [];
  for (let z = 0; z < terrain.height; z++)
    for (let x = 0; x < terrain.width; x++) {
      const start = cell(x, z);
      if (label[start] || !open(start)) continue;
      const members = [start];
      label[start] = found.length + 1;
      for (let head = 0; head < members.length; head++) {
        const at = members[head], column = at % STRIDE;
        for (const next of [column > 0 ? at - 1 : -1, column + 1 < terrain.width ? at + 1 : -1, at - STRIDE, at + STRIDE])
          if (next >= 0 && next < terrain.tiles.length && !label[next] && open(next)) {
            label[next] = label[start];
            members.push(next);
          }
      }
      found.push(members);
    }
  return found.sort((a, b) => b.length - a.length);
}

const dry = (at: number) => world.tiles.ground(at) !== "river";

test("Akitsu is wide land made of four islands with seas between them", () => {
  let area = 0;
  for (let z = 0; z < world.height; z++)
    for (let x = 0; x < world.width; x++) if (dry(cell(x, z))) area++;
  const share = area / (world.width * world.height);
  assert.ok(share >= 0.45 && share <= 0.5, `land covers ${(share * 100).toFixed(1)}% of the frame`);

  const islands = regions(dry).slice(0, 4);
  const owner = new Int8Array(world.tiles.length);
  islands.forEach((members, i) => members.forEach((at) => (owner[at] = i + 1)));
  const groups = islands.map((_, i) =>
    world.sites.filter(({ at }) => owner[at] === i + 1).map(({ name }) => name).sort().join(" "));
  assert.deepEqual(groups.sort(), [
    "Aomori Hiroshima Kumagaya Nagano Nagoya Sendai Takasaki",
    "Asahikawa Sapporo", "Fukuoka Kumamoto", "Matsuyama",
  ]);

  const strait = 12;
  const around: number[] = [];
  for (let z = -strait; z <= strait; z++)
    for (let x = -strait; x <= strait; x++)
      if (x * x + z * z < strait * strait) around.push(cell(x, z));
  for (const [i, members] of islands.entries())
    for (const at of members) {
      if (dry(at - 1) && dry(at + 1) && dry(at - STRIDE) && dry(at + STRIDE)) continue;
      const other = around.find((offset) => owner[at + offset] && owner[at + offset] !== i + 1);
      assert.equal(other, undefined, `a strait is under ${strait} cells near ${JSON.stringify(xy(at))}`);
    }
});

test("cliffs and water do not cut any Akitsu island into pockets", () => {
  const walkable = regions(passable);
  for (const island of regions(dry).slice(0, 4)) {
    const open = island.filter(passable);
    const members = new Set(open);
    const largest = walkable.find((region) => members.has(region[0]));
    assert.ok(largest && largest.length >= 0.99 * open.length,
      `${largest?.length} of ${open.length} walkable cells are connected`);
    for (const site of world.sites.filter(({ at }) => members.has(at)))
      assert.ok(largest.includes(site.at), `${site.name} is cut off`);
  }
});

function assertRivers(world: World) {
  const dry = (at: number) => world.tiles.ground(at) !== "river";
  const passable = (at: number) => land(world, at);
  const { rivers, lakes } = akitsu.recipe;
  assert.ok(rivers.length >= 10 && rivers.length <= 15, `${rivers.length} rivers`);
  assert.ok(lakes.length >= 6 && lakes.length <= 10, `${lakes.length} lakes`);
  const project = ([x, z]: readonly [number, number]) => ({ x: x * (world.width - 1), z: z * (world.height - 1) });
  const under = ({ x, z }: { x: number; z: number }) => cell(Math.round(x), Math.round(z));
  const sea = new Set(regions((at) => !dry(at) || world.tiles.ground(at) === "bridge", world)[0]);

  for (const [i, river] of rivers.entries()) {
    const points = river.points.map(project);
    const source = under(points[0]), mouth = under(points[points.length - 1]);
    assert.ok(sea.has(source) && sea.has(mouth), `river ${i} does not reach the sea`);
    assert.ok(world.tiles.elevation[source] > world.tiles.elevation[mouth], `river ${i} runs uphill`);

    assert.ok(river.fords.length >= 2, `river ${i} has ${river.fords.length} fords`);
    const lengths = points.slice(1).map((p, k) => Math.hypot(p.x - points[k].x, p.z - points[k].z));
    const total = lengths.reduce((sum, length) => sum + length, 0);
    for (const fraction of river.fords) {
      let along = fraction * total, k = 0;
      while (k < lengths.length - 1 && along > lengths[k]) along -= lengths[k++];
      const a = points[k], b = points[k + 1], t = along / lengths[k];
      // Two places six cells either side of the ford, square to the channel.
      const [near, far] = [6, -6].map((side) => under({
        x: a.x + (b.x - a.x) * t - ((b.z - a.z) / lengths[k]) * side,
        z: a.z + (b.z - a.z) * t + ((b.x - a.x) / lengths[k]) * side,
      }));
      const crossing = passable(near) && passable(far) ? route(world, near, far) : undefined;
      assert.ok(crossing && crossing.length <= 24, `river ${i} cannot be forded at ${fraction}`);
    }
  }
}

test("Akitsu rivers run from high ground to the sea and can be forded on foot", () => assertRivers(world));

function assertForest(world: World) {
  const dry = (at: number) => world.tiles.ground(at) !== "river";
  let dryCells = 0;
  for (let z = 0; z < world.height; z++)
    for (let x = 0; x < world.width; x++) if (dry(cell(x, z))) dryCells++;
  const belts = regions((at) => world.tiles.ground(at) === "forest", world);
  const forest = belts.reduce((sum, members) => sum + members.length, 0);
  let rock = 0;
  for (let at = 0; at < world.tiles.length; at++) if (world.tiles.ground(at) === "rock") rock++;

  assert.ok(forest / dryCells >= 0.55 && forest / dryCells <= 0.65, `forest is ${forest / dryCells} of the land`);
  assert.ok(rock / dryCells >= 0.05 && rock / dryCells <= 0.15, `rock is ${rock / dryCells} of the land`);
  assert.ok(belts[0].length >= 0.25 * forest, `the largest belt holds only ${belts[0].length / forest} of the forest`);
  for (const site of world.sites)
    for (let z = -16; z <= 16; z++)
      for (let x = -16; x <= 16; x++) {
        const at = site.at + cell(x, z);
        if (at !== site.wood && x * x + z * z <= 256)
          assert.notEqual(world.tiles.ground(at), "forest", `${site.name} has forest at ${x}, ${z}`);
      }
}

test("Akitsu is mostly forest in long belts, with rocky peaks and open ground at settlements", () => assertForest(world));

function assertSiteResources(candidate: World) {
  for (const site of candidate.sites) {
    assert.deepEqual([site.water, site.wood, site.stone, site.forage].map(at => candidate.tiles.ground(at)),
      ["river", "forest", "rock", "field"], site.name);
    assert.deepEqual([site.water, site.wood, site.stone, site.forage].map(at => dist(site.at, at)),
      [2, 1, 1, 1], site.name);
    assert.ok(land(candidate, site.at), site.name);
  }
}

test("Akitsu room seeds retain forest belts, river crossings and founding resources", () => {
  assertSiteResources(world);
  for (const seed of [1, 42, 123456]) {
    const candidate = makeWorld(seed, akitsu.id);
    assertForest(candidate);
    assertRivers(candidate);
    assertSiteResources(candidate);
    assertShikokuObjective(candidate);
    assert.ok(candidate.tiles.kind.some((kind, at) => kind !== world.tiles.kind[at]), `seed ${seed} changes ground cover`);
  }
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
