import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { Explored } from "../src/world/explored";
import { cell, STRIDE, Tiles, type World } from "../src/world";

function fixture(terrain: "open" | "lake" | "destination" | "dead end") {
  const width = 100, height = 65, tiles = new Tiles(STRIDE * height);
  const start = cell(15, 32), goal = cell(81, 32);
  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++)
      tiles.setGround(cell(x, z), "meadow");
  if (terrain === "lake")
    for (let z = 26; z <= 39; z++)
      for (let x = 38; x <= 46; x++)
        tiles.setGround(cell(x, z), "river");
  if (terrain === "dead end") {
    for (let x = 30; x <= 53; x++) {
      tiles.setGround(cell(x, 26), "river");
      tiles.setGround(cell(x, 38), "river");
    }
    for (let z = 26; z <= 38; z++) tiles.setGround(cell(53, z), "river");
  }
  if (terrain === "destination") {
    tiles.setGround(goal, "river");
    tiles.elevation[goal] = 500;
  }
  const world: World = {
    width, height, tiles, seed: 7, template: "River Basin", climateType: "Temperate",
    sites: [{ at: start, name: "Start", river: false, road: false, water: 1, forage: 1, wood: 1, stone: 1 }],
    objectives: [], capital: start,
  };
  const game = new Game({ solo: true }, () => 0.99, { world, fingerprint: "" });
  const player = game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  player.stock.food = player.stock.water = 10;
  const send = (kind: "Civilians" | "Convoy" = "Civilians") => {
    game.action("A", { op: "dispatch", kind, job: "all", n: 1, food: 5, water: 5, at: goal });
    return game.parties.at(-1)!;
  };
  return { game, player, start, goal, send };
}

test("orders and ETA match across worlds that differ only beyond sight", () => {
  for (const kind of ["Civilians", "Convoy"] as const) {
    const open = fixture("open"), hidden = fixture("destination");
    assert.equal(hidden.player.known.has(hidden.goal), false);
    open.send(kind);
    hidden.send(kind);
    const a = open.game.view("A").realm!.parties[0];
    const b = hidden.game.view("A").realm!.parties[0];
    assert.deepEqual([a.path, a.eta, a.destination], [b.path, b.eta, b.destination]);
    const party = hidden.game.parties[0];
    for (let i = 0; i < 40 && party.path.length; i++) hidden.game.tick();
    assert.equal(hidden.player.known.has(hidden.goal), true);
    assert.notEqual(party.at, hidden.goal);
    assert.deepEqual(party.path, []);
    assert.throws(() => hidden.game.action("A", { op: "order", id: party.id, mission: "March", at: hidden.goal }), /No traversable route/);
  }
});

test("a civilian party discovers a lake, goes around it and reaches the goal", () => {
  const { game, player, goal, send } = fixture("lake");
  const party = send();
  assert.ok(party.path.includes(cell(40, 32)));
  const chart = new Explored(game.world.width, game.world.height);
  chart.mark(game.view("A").realm!.sight);
  for (let i = 0; i < 55 && party.at !== goal; i++) {
    game.tick();
    chart.mark(game.view("A").realm!.sight);
    assert.notEqual(game.world.tiles.ground(party.at), "river");
  }
  assert.equal(party.at, goal);
  assert.equal(player.known.has(cell(38, 32)), true);
  assert.deepEqual(player.known.seen, chart.seen);
});

test("a convoy retraces its steps out of a dead end and reaches the goal", () => {
  const { game, goal, send } = fixture("dead end");
  const party = send("Convoy");
  let furthestEast = 0, turnedBack = false;
  for (let i = 0; i < 180 && party.at !== goal; i++) {
    game.tick();
    const x = party.at % STRIDE;
    furthestEast = Math.max(furthestEast, x);
    if (furthestEast >= 47 && x < 30) turnedBack = true;
  }
  assert.ok(turnedBack, "the convoy must retreat from inside the cul-de-sac");
  assert.equal(party.at, goal);
});
