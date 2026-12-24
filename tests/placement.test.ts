import assert from "node:assert/strict";
import test from "node:test";
import { akitsu } from "../src/mapdefs/akitsu";
import { Game } from "../src/sim";
import { FREE, judge } from "../src/sim/founding";
import { forestDensity } from "../src/sim/systems/forestry";
import { RuleError } from "../src/sim/state";
import { cell, dist, makeWorld, xy } from "../src/world";

const seed = 76392;
const world = makeWorld(seed, akitsu.id);

function lobby(population = 60) {
  const game = new Game({ seed, mode: "Conquest", population }, () => 0.9, { world, fingerprint: "" });
  for (const id of ["A", "B"]) game.add(id, id);
  return game;
}

/** Cells the rules accept, spread over the map, at least `apart` from each other. */
function suitable(game: Game, count: number, apart = FREE.spacing) {
  const found: number[] = [];
  for (let z = 120; z < world.height - 120; z += 37)
    for (let x = 120; x < world.width - 120; x += 37) {
      const at = cell(x, z);
      try {
        judge(game, at);
      } catch {
        continue;
      }
      if (found.every((v) => dist(v, at) >= apart)) found.push(at);
      if (found.length === count) return found;
    }
  throw new Error("no suitable ground");
}

test("a lord can start a fortress anywhere suitable, with its surroundings found and its build area cleared", () => {
  const game = lobby(), [one, two] = suitable(game, 2);
  game.action("A", { op: "claim", at: one });
  game.action("B", { op: "claim", at: two, name: "Hidden Keep" });
  const a = game.getRealm("A"), b = game.getRealm("B");
  assert.equal(a.anchor, one);
  assert.equal(b.townName, "Hidden Keep");
  assert.match(a.townName!, / Hold$/);
  assert.ok(a.resources && a.resources.water !== one && a.resources.wood !== one, "water and wood are found around it");

  const member = game.view("A").members.find((m) => m.id === "A")!;
  assert.equal(member.at, one);
  assert.equal(member.reach!.length, 3);
  assert.ok(member.reach![0] <= FREE.water && member.reach![1] <= FREE.wood);
  assert.ok(member.reach![2] === -1 || member.reach![2] <= FREE.stone, "stone is near or reported as none");

  game.action("A", { op: "start" });
  assert.equal(game.home(a), one);
  assert.ok(a.people.every((v) => v.at === one));
  const point = xy(one);
  for (let dz = -FREE.build; dz <= FREE.build; dz++)
    for (let dx = -FREE.build; dx <= FREE.build; dx++)
      if (dx * dx + dz * dz <= FREE.build * FREE.build)
        assert.equal(forestDensity(game, cell(point.x + dx, point.z + dz)), 0, "the build area has no forest");
});

test("unsuitable or crowded ground is refused, and a landmark can still be chosen instead", () => {
  const game = lobby(), [one] = suitable(game, 1);
  let sea = -1, rim = -1;
  for (let at = 0; (sea < 0 || rim < 0) && at < world.tiles.length; at += 13) {
    if (sea < 0 && world.tiles.ground(at) === "river") sea = at;
    if (rim < 0)
      try {
        judge(game, at);
      } catch (error) {
        if (/Too much water or rock/.test((error as Error).message)) rim = at;
      }
  }
  assert.throws(() => game.action("A", { op: "claim", at: sea }), /open ground/);
  assert.throws(() => game.action("A", { op: "claim", at: rim }), /Too much water or rock/);

  game.action("A", { op: "claim", at: one });
  const point = xy(one), near = cell(point.x + 60, point.z);
  assert.throws(() => game.action("B", { op: "claim", at: near }), /Keep 150 cells/);

  game.action("A", { op: "claim", site: 0 });
  const a = game.getRealm("A");
  assert.equal(a.site, 0);
  assert.equal(a.anchor, undefined, "choosing a landmark replaces the free fortress");
  assert.throws(() => game.action("A", { op: "claim", at: -1 }), RuleError);
});

test("a further fortress needs the first walled, enough people and 120 wood and 60 stone", () => {
  const game = lobby(), [one, two] = suitable(game, 2);
  game.action("A", { op: "claim", at: one });
  game.action("B", { op: "claim", at: two });
  game.action("A", { op: "start" });
  const a = game.getRealm("A"), home = game.home(a);
  Object.assign(a.stock, { food: 300, water: 300, wood: 400, stone: 200 });

  const point = xy(home);
  let target = -1;
  for (let dx = 40; target < 0 && dx < 120; dx += 3) {
    const at = cell(point.x + dx, point.z);
    try {
      judge(game, at, a);
      target = at;
    } catch {}
  }
  assert.ok(target >= 0);
  const send = (wood: number, stone: number) => {
    const result = game.action("A", { op: "dispatch", kind: "Civilians", job: "all", n: 10, at: target, food: 10, water: 10, wood, stone });
    return game.parties.find((p) => p.id === (result as { selectMany: string[] }).selectMany[0])!;
  };
  const settlers = send(125, 65);
  settlers.at = target;
  settlers.path = [];
  assert.throws(() => game.action("A", { op: "found", id: settlers.id, at: target }), /walled/);

  game.townWalls.set(a, { cells: [home] } as never);
  game.action("A", { op: "found", id: settlers.id, at: target });
  const village = game.towns("A").find((t) => game.home(t) === target)!;
  assert.equal(village.stock.wood, 5, "the fortress cost 120 wood");
  assert.equal(village.stock.stone, 5, "and 60 stone");
  assert.match(village.townName!, / Hold$/);

  const poor = send(30, 5);
  poor.at = cell(point.x - 60, point.z);
  poor.path = [];
  assert.throws(() => game.action("A", { op: "found", id: poor.id, at: poor.at }), /Carry 120 wood and 60 stone/);
});
