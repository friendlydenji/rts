import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { cell, dist, emptyStock, neighbors, xy } from "../src/world";
import { enclosure, land } from "../src/settlement";

function campaign(mode = "Conquest") {
  const game = new Game({ seed: 76392, mode, population: 28 }, () => 0.9);
  for (const [site, id] of ["A", "B"].entries()) {
    game.add(id, id);
    game.action(id, { op: "claim", site });
  }
  game.action("A", { op: "start" });
  return game;
}
function spot(game: Game, from: number, dx: number, dz: number) {
  const p = xy(from);
  return cell(p.x + dx, p.z + dz);
}
function march(game: Game, id: string, input: Record<string, unknown>) {
  const result = game.action(id, {
    op: "dispatch",
    food: 0,
    water: 0,
    ...input,
  });
  assert.ok(result && "selectMany" in result);
  return game.parties.find((a) => a.id === result.selectMany![0])!;
}

test("only companies on the same group order join, while Split preserves supply and selects the new wing", () => {
  const game = campaign(),
    town = game.getRealm("A"),
    home = game.home(town);
  for (const person of town.people.slice(0, 8))
    person.job = person.trade = "Infantry";
  town.stock.food = 80;
  town.stock.water = 80;
  const a = march(game, "A", {
    kind: "Army",
    job: "Infantry",
    n: 4,
    at: spot(game, home, 10, 0),
    food: 5,
    water: 7,
  });
  const b = march(game, "A", {
    kind: "Army",
    job: "Infantry",
    n: 4,
    at: spot(game, home, 10, 0),
    food: 9,
    water: 8,
  });
  for (let i = 0; i < 8; i++) game.tick();
  assert.ok(dist(a.at, home) > 5 && a.at === b.at);
  const target = spot(game, home, 24, 0);
  const stock = [a.stock.food + b.stock.food, a.stock.water + b.stock.water];
  game.action("A", { op: "moveGroup", ids: [a.id, b.id], at: target });
  game.tick();
  assert.equal(game.parties.length, 1);
  const company = game.parties[0];
  assert.equal(company.people.length, 8);
  assert.deepEqual([company.stock.food, company.stock.water], stock);
  const result = game.action("A", { op: "split", id: company.id, n: 2 });
  assert.ok(result && "select" in result);
  assert.equal(game.parties[1].id, result.select);
  assert.equal(game.parties[1].marchGroup, undefined);
  game.action("A", { op: "moveGroup", ids: [result.select], at: target });
  game.tick();
  assert.equal(game.parties.length, 2);
  assert.equal(
    game.parties.reduce((total, a) => total + a.people.length, 0),
    8,
  );
});

test("placement reserves the actual footprint against crops and other orders", () => {
  const game = campaign(),
    town = game.getRealm("A"),
    home = game.home(town);
  const at = spot(game, home, 6, -2);
  game.action("A", { op: "place", kind: "Workshop", at, town: home });
  assert.equal(town.works[0].at, at);
  assert.equal(town.works[0].cells?.length, 9);
  assert.throws(
    () =>
      game.action("A", { op: "place", kind: "Smithy", at: at + 1, town: home }),
    /Occupied/,
  );
  assert.throws(
    () => game.action("B", { op: "place", kind: "Granary", at, town: home }),
    /own town/,
  );
  assert.throws(
    () =>
      game.action("A", {
        op: "place",
        kind: "Boatyard",
        at: spot(game, home, 7, -7),
        town: home,
      }),
    /shoreline/,
  );
});

test("natural valley sides plus two walls enclose the town, and one missing section reopens it", () => {
  const game = new Game({ seed: 76392, template: "Frost Valley" });
  const w = game.world,
    base = cell(125, 125),
    q = xy(base),
    walls = new Set<number>();
  for (let dz = -96; dz <= 96; dz++)
    for (const x of [q.x - 4, q.x + 4]) {
      const at = cell(x, q.z + dz);
      w.tiles.setGround(at, "rock");
      w.tiles.elevation[at] = 50;
    }
  for (let dz = -6; dz <= 6; dz++)
    for (let dx = -3; dx <= 3; dx++)
      w.tiles.setGround(cell(q.x + dx, q.z + dz), "meadow");
  for (const dz of [-5, 5])
    for (let dx = -3; dx <= 3; dx++) walls.add(cell(q.x + dx, q.z + dz));
  assert.equal(enclosure(w, base, walls).cells.length, 63);
  walls.delete(cell(q.x, q.z + 5));
  assert.equal(enclosure(w, base, walls).cells.length, 0);
});

test("founding consumes carried supplies, own towns trade locally, and Conquest ends on the last lost town", () => {
  const game = campaign(),
    a = game.getRealm("A"),
    b = game.getRealm("B"),
    home = game.home(a);
  const near = spot(game, home, 32, 0);
  const at = [near, ...neighbors(near)].find((v) => land(game.world, v))!;
  a.stock.food = 80;
  a.stock.water = 80;
  a.stock.wood = 60;
  a.stock.stone = 30;
  const settlers = march(game, "A", {
    kind: "Civilians",
    job: "all",
    n: 5,
    at,
    food: 10,
    water: 10,
    wood: 29,
    stone: 5,
    seeds: 3,
  });
  for (let i = 0; i < 65 && settlers.path.length; i++) game.tick();
  assert.equal(settlers.at, at);
  game.action("A", { op: "found", id: settlers.id, at, name: "East Bank" });
  const village = game.towns("A").find((t) => game.home(t) === at)!;
  assert.equal(village.stock.wood, 5);
  assert.equal(village.stock.stone, 1);
  assert.equal(village.stock.seeds, 3);
  const supply = march(game, "A", {
    kind: "Convoy",
    job: "all",
    n: 2,
    at,
    food: 10,
    water: 5,
  });
  for (let i = 0; i < 65 && supply.path.length; i++) game.tick();
  const before = village.stock.food;
  game.action("A", {
    op: "cargo",
    id: supply.id,
    town: at,
    good: "food",
    amount: -3,
  });
  assert.equal(village.stock.food, before + 3);
  for (const person of b.people.slice(0, 10))
    person.job = person.trade = "Infantry";
  game.action("B", { op: "form", kind: "Army", job: "Infantry", n: 10 });
  const attacker = game.parties.at(-1)!;
  attacker.at = home;
  attacker.mission = "Engage";
  attacker.stock = { ...emptyStock(), food: 80, water: 80 };
  for (let i = 0; i < 22; i++) game.tick();
  assert.equal(game.getRealm("A"), village);
  assert.equal(game.owners.get(home), "B");
  assert.equal(game.ended, false);
  attacker.at = at;
  for (let i = 0; i < 22; i++) game.tick();
  assert.equal(game.owners.get(at), "B");
  assert.equal(game.ended, true);
  assert.equal(game.winner, "B");
});

test("a mixed land and sea selection moves the company and preserves the ship order on a known inland destination", () => {
  const game = campaign(),
    player = game.getRealm("A"),
    town = game.home(player);
  for (const person of player.people.slice(0, 8))
    person.job = person.trade = "Infantry";
  const infantry = march(game, "A", {
    kind: "Army",
    job: "Infantry",
    n: 4,
    at: spot(game, town, 9, 0),
  });
  player.stock.boats = 1;
  game.action("A", { op: "form", kind: "Vessel", job: "Infantry", n: 4 });
  const vessel = game.parties.at(-1)!;
  for (let i = 0; i < 12; i++) game.tick();
  const target = spot(game, town, 21, 0),
    prior = vessel.path;
  player.known.mark([[target, 0]]);
  const outcome = game.action("A", {
    op: "moveGroup",
    ids: [infantry.id, vessel.id],
    at: target,
  });
  assert.ok(
    outcome && "notice" in outcome && outcome.notice.includes("Vessel"),
  );
  assert.equal(vessel.path, prior);
  assert.equal(infantry.path.at(-1), target);
});

test("a defeated seat receives public campaign data while the other realms continue", () => {
  const game = new Game({ seed: 21, mode: "Conquest", mapSize: 576 });
  for (const [site, id] of ["A", "B", "C"].entries()) {
    game.add(id, id);
    game.action(id, { op: "claim", site });
  }
  game.action("A", { op: "start" });
  const a = game.getRealm("A");
  const b = game.getRealm("B");
  b.people[0].job = b.people[0].trade = "Infantry";
  game.action("B", { op: "form", kind: "Army", n: 1, job: "Infantry" });
  const army = game.parties[0];
  army.at = game.home(a);
  army.mission = "Engage";
  army.stock.food = army.stock.water = 80;
  for (let i = 0; i < 22; i++) game.tick();
  assert.equal(game.ended, false);
  assert.equal(game.owners.get(game.home(a)), "B");
  assert.equal(game.view("A").realm, null);
  assert.ok(game.view("B", 0, game.home(a)).realm);
});

test("Load and Deliver count wood already in a convoy", () => {
  const game = campaign();
  const town = game.getRealm("A");
  town.stock.food = town.stock.wood = 40;
  game.action("A", { op: "form", kind: "Convoy", n: 1 });
  game.action("A", { op: "form", kind: "Convoy", n: 1 });
  const [recipient, donor] = game.parties;
  game.action("A", { op: "cargo", id: recipient.id, good: "wood", amount: 24 });
  game.action("A", { op: "load", id: donor.id, food: 20, water: 0 });
  assert.throws(
    () => game.action("A", { op: "load", id: recipient.id, food: 1, water: 0 }),
    /carrying space/,
  );
  game.action("A", { op: "deliver", id: donor.id, target: recipient.id });
  assert.equal(recipient.stock.food, 0);
  assert.equal(donor.stock.food, 20);
});

test("a visible foreign town does not reveal a housing district beyond sight", () => {
  const game = campaign();
  const a = game.getRealm("A");
  const b = game.getRealm("B");
  const bHome = game.world.sites[b.site].at;
  const { x, z } = xy(game.home(a));
  b.anchor = cell(x + 9, z);
  game.villages.delete(bHome);
  game.villages.set(b.anchor, b);
  const housing = cell(x + 12, z);
  b.works.push({ kind: "Housing", at: housing, progress: 1, stock: emptyStock() });
  const town = game.view("A").realm?.foreignTowns.find((item) => item.owner === "B");
  assert.equal(town?.at, b.anchor);
  assert.equal(town?.housing, undefined);
});

test("a second open gate does not add another annual immigration roll", () => {
  const game = campaign();
  const a = game.getRealm("A");
  const extra = {
    ...a,
    anchor: spot(game, game.home(a), 28, 0),
    guests: [],
    works: [{ kind: "Gate" as const, at: 0, progress: 1, stock: emptyStock() }],
  };
  a.works.push({ kind: "Gate", at: 0, progress: 1, stock: emptyStock() });
  game.villages.set(extra.anchor, extra);
  game.rng = () => 0.2;
  game.time = 60;
  for (const town of game.towns("A")) game.visitors(town);
  assert.equal(a.guests.length + extra.guests.length, 1);
});

test("formation summaries refresh when a wing splits or starvation removes a member", () => {
  const game = campaign();
  const realm = game.getRealm("A");
  for (const person of realm.people.slice(0, 6))
    person.job = person.trade = "Infantry";
  game.action("A", { op: "form", kind: "Army", n: 6, job: "Infantry" });
  const army = game.parties[0];
  assert.equal(game.view("A").realm?.parties[0].rations, 6);
  game.action("A", { op: "split", id: army.id, n: 2 });
  assert.deepEqual(game.view("A").realm?.parties.map(p=>p.rations), [4, 2]);
  army.exhaustion = 90;
  game.time = 9;
  game.tick();
  assert.deepEqual(game.view("A").realm?.parties.map(p=>p.rations), [3, 2]);
});

test("changing a deployed soldier at the same headcount refreshes the cached types", () => {
  const game = campaign();
  const town = game.getRealm("A");
  town.people[0].job = town.people[0].trade = "Infantry";
  game.action("A", { op: "form", kind: "Army", n: 1, job: "Infantry" });
  const army = game.parties[0];
  const person = army.people[0];
  assert.deepEqual(game.view("A").realm?.parties[0].types, ["Infantry"]);
  game.replacePartyMember(army, 0, { ...person, job: "Archer" });
  assert.equal(army.people.length, 1);
  assert.deepEqual(game.types(army), ["Archer"]);
  assert.deepEqual(game.view("A").realm?.parties[0].types, ["Archer"]);
});

test("a right-click order on a boxed resident group moves adults and leaves children at home", () => {
  const game = campaign();
  const town = game.getRealm("A");
  const home = game.home(town);
  const child = game.person(home, 4);
  town.people.push(child);
  const group = game.view("A").realm!.residentGroups.find((item) => item.at === home)!;
  const destination = spot(game, home, 9, 0);
  const result = game.action("A", {op:"moveGroup", ids:[group.id], at:destination});
  assert.ok(result && "replacements" in result && result.replacements[group.id]);
  assert.equal(town.people.length, 1);
  assert.equal(town.people[0], child);
  assert.equal(game.parties[0].people.length, 28);
  assert.equal(game.parties[0].destination, destination);
  assert.throws(() => game.action("B", {op:"moveGroup", ids:[group.id], at:destination}), /own residents/);
});

test("construction advances over multiple ticks even with a full crew", () => {
  const game = campaign();
  const town = game.getRealm("A");
  const home = game.home(town);
  const at = spot(game, home, 6, -2);
  game.action("A", { op: "place", kind: "Workshop", at, town: home });
  const work = town.works[0];
  assert.equal(work.progress, 0);
  for (const person of town.people) {
    person.job = person.trade = "Builder";
    person.at = work.workerAt ?? work.at;
  }
  Object.assign(town.stock, { wood: 100, stone: 100, food: 100, water: 100 });
  game.tick();
  assert.ok(work.progress > 0 && work.progress <= 1 / 12);
  for (let i = 0; i < 10; i++) game.tick();
  assert.ok(work.progress < 1);
  for (let i = 0; i < 20 && work.progress < 1; i++) game.tick();
  assert.equal(work.progress, 1);
});

test("an arc order records drag width and facing for the selected company's own units", () => {
  const game = campaign();
  const home = game.home(game.getRealm("A"));
  const a = march(game, "A", { kind: "Civilians", job: "all", n: 6, at: spot(game, home, 10, 0) });
  const command = { op: "formation", ids: [a.id], from: home, at: spot(game, home, 0, 8), shape: "arc" };
  assert.throws(() => game.action("B", command), /own formation/);
  game.action("A", command);
  assert.deepEqual(a.formation, { shape: "arc", width: 8, yaw: -Math.PI / 2 });
});
