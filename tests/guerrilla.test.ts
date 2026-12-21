import assert from "node:assert/strict";
import { test } from "node:test";
import { akitsu } from "../src/mapdefs/akitsu";
import { Game } from "../src/sim";
import { CONCEALMENT, coverSide, hidden } from "../src/sim/concealment";
import { RuleError, type Party } from "../src/sim/state";
import { detects } from "../src/sim/view";
import { cell, climate, dist, emptyStock, makeWorld, MODES, stepSeconds, TEMPLATES, xy } from "../src/world";

const seed = 76392;
const world = makeWorld(seed, akitsu.id);

/** Centre of an all-forest rectangle far from every founding site, so nothing else interferes. */
function forestLane(halfX = 15, halfZ = 7) {
  for (let z = 60; z < world.height - 60; z += 5)
    for (let x = 60; x < world.width - 60; x += 5) {
      if (world.sites.some(({ at }) => dist(at, cell(x, z)) < 100)) continue;
      let all = true;
      for (let j = -halfZ; all && j <= halfZ; j++)
        for (let i = -halfX; all && i <= halfX; i++) all = world.tiles.ground(cell(x + i, z + j)) === "forest";
      if (all) return { x, z };
    }
  throw new Error("No forest lane on this map");
}
const lane = forestLane();
const at = (dx: number, dz = 0) => cell(lane.x + dx, lane.z + dz);

function start() {
  const game = new Game({ seed, population: 100 }, () => 0.8, { world, fingerprint: "" });
  for (const [i, id] of ["Amber", "Blue"].entries()) {
    game.add(id, id);
    game.action(id, { op: "claim", site: i });
  }
  game.action("Amber", { op: "start" });
  return game;
}

function force(game: Game, owner: string, n: number, where: number, job = "Infantry"): Party {
  const adults = game.getRealm(owner).people.filter((v) => v.job === "Idle").slice(0, n);
  assert.equal(adults.length, n, "the town has enough adults");
  for (const v of adults) v.job = v.trade = job as never;
  game.action(owner, { op: "form", n, kind: "Army", job });
  const party = game.parties.at(-1)!;
  Object.assign(party, { at: where, path: [], mission: "Hold", stock: emptyStock() });
  return party;
}

function approach(party: Party, from: number, to: number) {
  const a = xy(from), b = xy(to), cells: number[] = [];
  for (let x = a.x + Math.sign(b.x - a.x); x !== b.x + Math.sign(b.x - a.x); x += Math.sign(b.x - a.x))
    cells.push(cell(x, a.z));
  Object.assign(party, { path: cells, destination: to, mission: "March", next: 0 });
}

test("a force needs forest cover of one cell per five people, never under 3 x 3", () => {
  assert.deepEqual([1, 45, 46, 125, 126, 245, 246].map(coverSide), [3, 3, 5, 5, 7, 7, 9]);
});

test("a party hides only on guerrilla march, with enough forest around it, and attacks show it", () => {
  const game = start();
  const ambusher = force(game, "Blue", 20, at(0));
  assert.equal(hidden(game, ambusher), false, "normal march never hides");
  ambusher.guerrilla = true;
  assert.equal(hidden(game, ambusher), true);

  const large = force(game, "Blue", 50, at(0, 3));
  large.guerrilla = true;
  assert.equal(hidden(game, large), true, "a 5 x 5 square fits inside the lane");
  let rim = -1;
  for (let i = 0; rim < 0 && i < world.tiles.length - 1; i++)
    if (xy(i).x > 0 && xy(i).x < world.width - 2 && world.tiles.ground(i) === "forest" && world.tiles.ground(i + 1) !== "forest")
      rim = i;
  large.at = rim;
  assert.equal(hidden(game, large), false, "forest on one side only is not cover");
  ambusher.at = rim;
  assert.equal(hidden(game, ambusher), false);
  ambusher.at = at(0);

  ambusher.exposedUntil = game.time + CONCEALMENT.exposedSeconds;
  assert.equal(hidden(game, ambusher), false, "an attack exposes the party");
  game.time = ambusher.exposedUntil;
  assert.equal(hidden(game, ambusher), true);
});

test("hidden parties are noticed at 2 cells, 4 beside a scout and 6 from a watchtower", () => {
  const game = start();
  const target = force(game, "Blue", 12, at(0));
  target.guerrilla = true;
  const amber = game.getRealm("Amber");
  const watcher = force(game, "Amber", 8, at(-3));
  const known = (distance: number) => {
    watcher.at = at(-distance);
    return detects(game, amber, target);
  };
  assert.deepEqual([1, 2, 3].map(known), [true, true, false]);

  amber.people.find((v) => v.job === "Idle")!.job = "Scout";
  const scouts = force(game, "Amber", 1, at(-4), "Scout");
  assert.equal(detects(game, amber, target), true, "a scout party spots it at four cells");
  scouts.at = at(-5);
  assert.equal(detects(game, amber, target), false);

  game.parties = game.parties.filter((v) => v !== scouts && v !== watcher);
  amber.works.push({ at: at(-6), kind: "Watchtower", progress: 1, stock: emptyStock() });
  assert.equal(detects(game, amber, target), true, "a watchtower spots it at six");
  target.at = at(1);
  assert.equal(detects(game, amber, target), false);

  target.guerrilla = false;
  target.at = at(0);
  assert.equal(detects(game, amber, target), true, "a party on normal march is seen from afar");
});

test("an enemy the realm cannot see changes nothing it can observe", () => {
  const march = (enemyGuerrilla?: boolean) => {
    const g = start();
    const walker = force(g, "Amber", 8, at(-14, 6));
    const enemy = enemyGuerrilla === undefined ? undefined : force(g, "Blue", 12, at(0, -6));
    if (enemy) enemy.guerrilla = enemyGuerrilla;
    approach(walker, at(-14, 6), at(14, 6));
    for (let i = 0; i < 4; i++) g.tick();
    return { g, walker };
  };
  const alone = march(), unseen = march(true), seen = march(false);
  assert.equal(unseen.walker.at, alone.walker.at, "a hidden enemy within 24 cells does not slow the march");
  assert.notEqual(seen.walker.at, alone.walker.at, "a visible one does");

  const flagged = (guerrilla: boolean) => {
    const g = start();
    const party = force(g, "Amber", 8, at(-14, 6));
    force(g, "Blue", 12, at(-14, 3)).guerrilla = guerrilla;
    return g.view("Amber").realm!.parties.find((v) => v.id === party.id)!.battle;
  };
  assert.equal(flagged(true), false, "no battle flag for an enemy it cannot see");
  assert.equal(flagged(false), true);
  assert.equal(unseen.g.view("Amber").realm!.contacts.length, 0, "no contact is reported");
});

test("a hidden party strikes first when an enemy walks in, then stands exposed", () => {
  const casualties = (guerrilla: boolean) => {
    const game = start();
    const defender = force(game, "Blue", 24, at(0));
    defender.guerrilla = guerrilla;
    const walker = force(game, "Amber", 24, at(-12));
    approach(walker, at(-12), at(-1));
    let ticks = 0;
    while (dist(walker.at, defender.at) > 1 && ticks++ < 40) game.tick();
    assert.ok(dist(walker.at, defender.at) <= 1, "the walker reached the defender");
    return { lost: 24 - walker.people.length, defender, game };
  };
  const ambush = casualties(true), open = casualties(false);
  assert.ok(ambush.lost >= 5, `the ambush cost ${ambush.lost}`);
  assert.ok(ambush.lost > open.lost);
  assert.equal(hidden(ambush.game, ambush.defender), false, "the ambusher is exposed");
  assert.equal(ambush.defender.exposedUntil, ambush.game.time + CONCEALMENT.exposedSeconds);
});

test("guerrilla march creeps through forest, slower the more people it has", () => {
  const forest: [number, number] = [at(0), at(1)];
  let open: [number, number] | undefined;
  for (let i = 0; !open && i < world.tiles.length - 1; i++)
    if (xy(i).x < world.width - 1 && world.tiles.ground(i) === "meadow" && world.tiles.ground(i + 1) === "meadow")
      open = [i, i + 1];
  const seconds = (pair: [number, number], stealth?: { people: number; convoy: boolean }) =>
    stepSeconds(world, pair[0], pair[1], false, "Clear", false, true, stealth);
  // Seconds are the inverse of speed, so the ratio to the normal forest step is 0.78 over the new factor.
  const slowdown = (people: number, convoy = false) => seconds(forest, { people, convoy }) / seconds(forest);
  const near = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, `${a} is not ${b}`);
  near(slowdown(10), 1.1);
  near(slowdown(100), 2);
  near(slowdown(300), 0.78 / 0.25);
  near(slowdown(2000), 0.78 / 0.25);
  near(slowdown(100, true), 2 / 0.65);
  assert.equal(seconds(open!, { people: 100, convoy: false }), seconds(open!), "open ground is unaffected");
});

test("dense fog exists on Akitsu only and lets guerrilla vessels hide", () => {
  const sea = (() => {
    for (let z = 5; z < world.height; z += 50)
      if (world.tiles.ground(cell(5, z)) === "river" && world.tiles.depth[cell(5, z)] > 0.9) return cell(5, z);
    throw new Error("no open sea");
  })();
  const foggy = (w: typeof world, where: number) => {
    const times: number[] = [];
    for (let t = 0; t < 6000; t += 5) if (climate(w, where, t) === "Fog") times.push(t);
    return times;
  };
  const fog = foggy(world, sea);
  assert.ok(fog.length > 0, "Akitsu has fog");
  for (const template of TEMPLATES) {
    const other = makeWorld(5, template);
    assert.equal(foggy(other, cell(Math.floor(other.width / 2), Math.floor(other.height / 2))).length, 0, template);
  }

  const game = start();
  const ship = force(game, "Blue", 4, sea);
  Object.assign(ship, { kind: "Vessel", guerrilla: true });
  const clear = Array.from({ length: 600 }, (_, i) => i * 5).find((t) => climate(world, sea, t) !== "Fog")!;
  game.time = fog[0];
  assert.equal(hidden(game, ship), true, "a vessel in dense fog hides");
  game.time = clear;
  assert.equal(hidden(game, ship), false);
});

test("march mode is a per-party order that exists only where the map allows it", () => {
  const game = start();
  const party = force(game, "Amber", 4, at(0));
  game.action("Amber", { op: "stance", id: party.id, guerrilla: true });
  assert.equal(party.guerrilla, true);
  assert.equal(game.view("Amber").realm!.parties.find((v) => v.id === party.id)!.guerrilla, true);
  assert.throws(() => game.action("Amber", { op: "stance", id: party.id, guerrilla: "yes" }), RuleError);
  game.action("Amber", { op: "stance", id: party.id, guerrilla: false });
  assert.equal(party.guerrilla, false);

  const plain = new Game({ seed: 71, mode: MODES[0], population: 24 }, () => 0.8);
  for (const [i, id] of ["Amber", "Blue"].entries()) {
    plain.add(id, id);
    plain.action(id, { op: "claim", site: i });
  }
  plain.action("Amber", { op: "start" });
  assert.throws(() => plain.action("Amber", { op: "stance", id: "any", guerrilla: true }), RuleError);
});

test("one stance order changes all selected owned parties atomically", () => {
  const game = start();
  const parties = Array.from({ length: 13 }, () => force(game, "Amber", 1, at(0)));
  const enemy = force(game, "Blue", 1, at(0));
  const ids = parties.map(party => party.id);
  assert.throws(() => game.action("Amber", { op: "stance", ids: [...ids, enemy.id], guerrilla: true }), RuleError);
  assert.ok(parties.every(party => !party.guerrilla));
  game.action("Amber", { op: "stance", ids, guerrilla: true });
  assert.ok(parties.every(party => party.guerrilla));
  game.action("Amber", { op: "stance", ids, guerrilla: false });
  assert.ok(parties.every(party => !party.guerrilla));
});

test("merging two guerrilla armies preserves the latest exposure deadline", () => {
  const game = start();
  const a = force(game, "Amber", 6, at(0));
  const b = force(game, "Amber", 8, at(1));
  a.guerrilla = b.guerrilla = true;
  b.exposedUntil = game.time + CONCEALMENT.exposedSeconds;
  game.action("Amber", { op: "merge", id: a.id, target: b.id });
  assert.equal(a.people.length, 14);
  assert.equal(a.exposedUntil, b.exposedUntil);
  assert.equal(hidden(game, a), false);
});

for (const job of ["Archer", "Gunner"]) {
  test(job + " remains exposed while repeatedly attacking", () => {
    const game = start();
    const attacker = force(game, "Blue", 6, at(0), job);
    const target = force(game, "Amber", 40, at(-2));
    attacker.guerrilla = true;
    for (let i = 0; i < 18; i++) game.tick();
    assert.ok(target.people.length < 40);
    assert.equal(attacker.exposedUntil, game.time + CONCEALMENT.exposedSeconds);
    assert.equal(hidden(game, attacker), false);
  });
}

test("marching companies joining automatically preserve exposure", () => {
  const game = start();
  const a = force(game, "Amber", 6, at(0));
  const b = force(game, "Amber", 8, at(0));
  a.guerrilla = b.guerrilla = true;
  a.marchGroup = b.marchGroup = "same-order";
  b.exposedUntil = game.time + CONCEALMENT.exposedSeconds;
  game.tick();
  const survivors = game.parties.filter(party => party.owner === "Amber");
  assert.equal(survivors.length, 1);
  assert.equal(survivors[0].people.length, 14);
  assert.equal(survivors[0].exposedUntil, b.exposedUntil);
  assert.equal(hidden(game, survivors[0]), false);
});

test("scouting orders skip hidden enemies beyond detection range", () => {
  const game = start();
  const scout = force(game, "Amber", 1, at(-5), "Scout");
  const target = force(game, "Blue", 12, at(0));
  target.guerrilla = true;
  const order = () => game.action("Amber", { op: "scout", id: scout.id });
  assert.throws(order, /No formation within scouting range/);
  scout.at = at(-4);
  order();
  assert.equal(scout.scoutReady, game.time + 20);
});
