import assert from "node:assert/strict";
import test from "node:test";
import { akitsu } from "../src/mapdefs/akitsu";
import { Game } from "../src/sim";
import { hidden } from "../src/sim/concealment";
import { cutTarget, FOREST, forestDensity, forestry } from "../src/sim/systems/forestry";
import { cell, dist, emptyStock, makeWorld, stepSeconds, xy } from "../src/world";

const seed = 76392;
const world = makeWorld(seed, akitsu.id);

function campaign() {
  const game = new Game({ seed, mode: "Conquest", population: 100 }, () => 0.9, { world, fingerprint: "" });
  for (const [site, id] of ["A", "B"].entries()) {
    game.add(id, id);
    game.action(id, { op: "claim", site });
  }
  game.action("A", { op: "start" });
  return game;
}

/** `n` adults of town A set to cut `at`. */
function cutters(game: Game, n: number, at: number) {
  const adults = game.getRealm("A").people.filter((v) => game.adult(v)).slice(0, n);
  assert.equal(adults.length, n);
  for (const v of adults) {
    v.job = v.trade = "Woodcutter";
    v.cut = at;
  }
  return adults;
}
const grove = (game: Game) => {
  const probe = game.getRealm("A").people.find((v) => game.adult(v))!;
  const at = cutTarget(game, game.getRealm("A"), probe);
  probe.cut = undefined;
  game.cutting.clear();
  assert.notEqual(at, undefined);
  return at!;
};
const run = (game: Game, seconds: number) => {
  for (let i = 0; i < seconds; i++) forestry(game);
};

test("a forest cell thins only when more than three woodcutters work it, and a cleared cell stays cleared", () => {
  const game = campaign(), at = grove(game);
  assert.equal(forestDensity(game, at), 1);

  const cleared = game.forest.size;
  const three = cutters(game, 3, at);
  run(game, 600);
  assert.equal(game.forest.size, cleared, "three woodcutters never thin a cell");

  const five = cutters(game, 5, at);
  run(game, 150);
  assert.ok(Math.abs(forestDensity(game, at) - 0.5) < 1e-6, `five woodcutters left ${forestDensity(game, at)}`);

  for (const v of five) v.cut = undefined;
  run(game, 50);
  assert.ok(forestDensity(game, at) > 0.5, "with nobody cutting, it grows back");
  run(game, 200);
  assert.equal(game.forest.has(at), false, "and is untouched again once full");

  const eight = cutters(game, 8, at);
  run(game, 130);
  assert.equal(forestDensity(game, at), 0, "eight woodcutters clear it in two minutes");
  for (const v of eight) v.cut = undefined;
  run(game, 2000);
  assert.equal(forestDensity(game, at), 0, "cleared forest does not come back");
  assert.equal(three.length, 3);
});

test("cover and movement follow the forest that is left", () => {
  const game = campaign();
  let centre = -1;
  for (let z = 80; centre < 0 && z < world.height - 80; z += 4)
    for (let x = 80; centre < 0 && x < world.width - 80; x += 4) {
      let all = true;
      for (let j = -2; all && j <= 2; j++)
        for (let i = -2; all && i <= 2; i++) all = world.tiles.ground(cell(x + i, z + j)) === "forest";
      if (all && !world.sites.some(({ at }) => dist(at, cell(x, z)) < 60)) centre = cell(x, z);
    }
  assert.ok(centre >= 0);
  const party = {
    ...game.parties[0], id: "g", owner: "B", at: centre, kind: "Army" as const, guerrilla: true, people: game.getRealm("B").people.slice(0, 8),
    stock: emptyStock(), path: [], exposedUntil: 0,
  };
  game.parties.push(party as never);
  assert.equal(hidden(game, party as never), true);
  game.forest.set(centre, FOREST.cover - 0.01);
  assert.equal(hidden(game, party as never), false, "thin forest no longer hides a party");
  game.forest.set(centre, FOREST.cover);
  assert.equal(hidden(game, party as never), true);

  const to = centre + 1;
  const seconds = (cleared: boolean) => stepSeconds(world, centre, to, false, "Clear", false, true, undefined, cleared);
  assert.ok(seconds(true) < seconds(false), "cleared ground is quicker to cross than forest");
});

test("woodcutters work forest cells three at a time and bring home wood", () => {
  const game = campaign(), town = game.getRealm("A");
  for (const v of town.people.filter((v) => game.adult(v)).slice(0, 7)) v.job = v.trade = "Woodcutter";
  const before = town.stock.wood, cleared = game.forest.size;
  for (let i = 0; i < 300; i++) game.tick();
  const perCell = new Map<number, number>();
  for (const v of town.people)
    if (v.job === "Woodcutter") {
      assert.notEqual(v.cut, undefined);
      assert.equal(world.tiles.ground(v.cut!), "forest");
      perCell.set(v.cut!, (perCell.get(v.cut!) ?? 0) + 1);
    }
  assert.deepEqual([...perCell.values()].sort(), [1, 3, 3], "three, three and one");
  assert.ok(town.stock.wood > before, "wood came from the forest");
  assert.equal(game.forest.size, cleared, "three to a cell never thins it");
  assert.ok(dist(game.home(town), [...perCell.keys()][0]) <= FOREST.radius);
});

test("a realm hears only of forest it has seen cut", () => {
  const game = campaign(), a = game.getRealm("A"), b = game.getRealm("B");
  const near = grove(game), far = cell((xy(near).x + 500) % world.width, xy(near).z);
  const base = new Set(game.forest.keys());
  const news = (id: string) => game.view(id).realm!.forest.filter(([at]) => !base.has(at));
  game.forest.set(near, 0.5);
  game.forest.set(far, 0);
  a.known.seen[xy(near).z * a.known.width + xy(near).x] = 255;
  assert.equal(a.known.has(far), false);
  assert.deepEqual(news("A"), [[near, 0.5]], "cut forest beyond its sight is not reported");
  assert.deepEqual(news("B"), [], "a realm that has not seen it learns nothing");
  assert.equal(b.known.has(near), false);

  // Its own woodcutters show it forest far outside its sight.
  const adult = a.people.find((v) => game.adult(v))!;
  adult.job = adult.trade = "Woodcutter";
  adult.cut = far;
  assert.deepEqual(news("A").sort((x, y) => y[1] - x[1]), [[near, 0.5], [far, 0]]);
  assert.deepEqual(news("B"), []);
});
