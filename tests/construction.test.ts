import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { cellHp, laborOf, LABOR } from "../src/settlement";
import { territoryChanged } from "../src/sim/systems/territory";
import { jobs } from "../src/sim/systems/works";
import { cell, xy } from "../src/world";

function campaign() {
  const game = new Game({ seed: 76392, mode: "Conquest", population: 28 }, () => 0.9);
  for (const [site, id] of ["A", "B"].entries()) {
    game.add(id, id);
    game.action(id, { op: "claim", site });
  }
  game.action("A", { op: "start" });
  return game;
}
const spot = (from: number, dx: number, dz: number) => cell(xy(from).x + dx, xy(from).z + dz);

/** Seconds a crew of `n` builders needs for one Watchtower. */
function finish(n: number) {
  const game = campaign(), town = game.getRealm("A"), home = game.home(town);
  game.action("A", { op: "place", kind: "Watchtower", at: spot(home, 6, -2), town: home });
  const work = town.works[0];
  const adults = town.people.filter((v) => game.adult(v)).slice(0, n);
  for (const person of adults) {
    person.job = person.trade = "Builder";
    person.at = work.workerAt ?? work.at;
  }
  Object.assign(town.stock, { wood: 100, stone: 100, food: 100, water: 100 });
  let seconds = 0;
  while (work.progress < 1 && seconds < 600) {
    game.tick();
    seconds++;
  }
  return { seconds, spent: { wood: 100 - town.stock.wood, stone: 100 - town.stock.stone } };
}

test("building takes labor that builders share, and still costs materials as it goes", () => {
  const one = finish(1), four = finish(4);
  assert.ok(one.seconds >= 30, `one builder needs ${one.seconds} s for a watchtower of ${LABOR.Watchtower} labor`);
  assert.ok(one.seconds / four.seconds > 3 && one.seconds / four.seconds < 5, `${one.seconds} s alone, ${four.seconds} s with four`);
  for (const { spent } of [one, four]) {
    assert.ok(Math.abs(spent.wood - 5) < 0.01 && Math.abs(spent.stone - 2) < 0.01, JSON.stringify(spent));
  }
});

test("builders spread over every unfinished work", () => {
  const game = campaign(), town = game.getRealm("A"), home = game.home(town);
  game.action("A", { op: "place", kind: "Watchtower", at: spot(home, 6, -2), town: home });
  game.action("A", { op: "place", kind: "Field depot", at: spot(home, 6, 3), town: home });
  const [tower, depot] = town.works;
  for (const person of town.people.filter((v) => game.adult(v)).slice(0, 4)) {
    person.job = person.trade = "Builder";
    person.at = tower.workerAt ?? tower.at;
  }
  Object.assign(town.stock, { wood: 100, stone: 100, food: 100, water: 100 });
  assert.equal(jobs(game, town).length, 2);
  for (let i = 0; i < 30; i++) game.tick();
  assert.ok(tower.progress > 0 && depot.progress > 0, `${tower.progress} and ${depot.progress}`);
});

test("a besieger breaks one wall cell and no more, and repairs cost materials and labor", () => {
  const game = campaign(), a = game.getRealm("A"), b = game.getRealm("B"), home = game.home(a);
  game.action("A", { op: "place", kind: "Walls", at: spot(home, 8, -4), end: spot(home, 8, 4), town: home });
  const wall = a.works[0];
  assert.equal(wall.cells!.length, 9);
  assert.equal(laborOf(wall), 36);
  wall.progress = 1;
  territoryChanged(game);
  const middle = spot(home, 8, 0);
  assert.ok(game.barriers.has(middle));

  for (const person of b.people.slice(0, 10)) person.job = person.trade = "Infantry";
  game.action("B", { op: "form", kind: "Army", n: 10, job: "Infantry" });
  const army = game.parties.at(-1)!;
  Object.assign(army, { at: spot(home, 9, 0), mission: "Engage", destination: home, path: [] });
  army.stock.food = army.stock.water = 80;

  let rounds = 0;
  while (!game.barriers.has(middle) === false && rounds < 400) {
    game.tick();
    if (game.time % 6 === 0) rounds++;
    if (rounds === 1) {
      const hurt = Object.entries(wall.damage ?? {});
      assert.equal(hurt.length, 1, "one cell is hit");
      assert.ok(hurt[0][1] > 0 && hurt[0][1] < cellHp("Walls"));
    }
  }
  assert.ok(rounds > 1, "a wall cell holds more than one round");
  assert.equal(game.barriers.has(middle), false, "the breach is open");
  assert.equal(wall.cells!.length, 8, "only the cell that fell is gone");
  assert.ok(game.barriers.has(spot(home, 8, 1)) && game.barriers.has(spot(home, 8, -1)));

  // The owner repairs: builders walk to the breach, and the materials go with the work.
  assert.throws(() => game.action("B", { op: "repair" }), /No wall or gate needs repair/);
  Object.assign(a.stock, { wood: 50, stone: 50, food: 100, water: 100 });
  army.mission = "Hold";
  game.parties = game.parties.filter((v) => v !== army);
  game.action("A", { op: "repair" });
  assert.equal(wall.mend, true);
  for (const person of a.people.filter((v) => game.adult(v)).slice(0, 3)) person.job = person.trade = "Builder";
  for (let i = 0; i < 200 && wall.mend; i++) {
    for (const person of a.people.filter((v) => v.job === "Builder")) person.at = jobs(game, a)[0]?.at ?? person.at;
    game.tick();
  }
  assert.equal(wall.mend, false);
  assert.equal(wall.cells!.length, 9);
  assert.ok(game.barriers.has(middle));
  assert.equal(Object.keys(wall.damage ?? {}).length, 0);
  const wood = 50 - a.stock.wood, stone = 50 - a.stock.stone;
  assert.ok(wood > 0 && wood <= 2.5 && stone > 0 && stone <= 3.5, `repair spent ${wood} wood and ${stone} stone`);
});
