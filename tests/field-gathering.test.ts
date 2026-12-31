import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { cell, emptyStock, dist, neighbors, route, xy } from "../src/world";
import { checkPlacement, cliff } from "../src/settlement";
import { occupiedCells } from "../src/sim/systems/territory";
import { economy } from "../src/sim/systems/economy";
import { gatherAt, partyEffort } from "../src/sim/systems/gathering";
import { resourcesNear, takeResource, resourceAmount } from "../src/sim/systems/resources";

test("founders move before building a camp, assign workers directly, and physically deliver to tent or granary", () => {
  const game = new Game({ seed: 76392, template: "akitsu", population: 24, solo: true, fieldStart: true });
  const town = game.add("A", "A");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  const origin = game.home(town);
  assert.equal(town.campPlaced, false);
  assert.throws(() => game.action("A", { op: "assign", from: "Idle", to: "Forager", n: 1 }), /Place your starting tent/);
  const sites = new Set([...game.world.objectives, ...game.world.sites.map(site => site.at)]);
  const site = neighbors(origin).find(at => {
    const ground = game.world.tiles.ground(at);
    return !sites.has(at) && (ground === "meadow" || ground === "field") &&
      !cliff(game.world, at) && route(game.world, origin, at)?.length === 1;
  })!;
  assert.notEqual(site, undefined);
  game.action("A", { op: "campMove", at: site });
  game.tick();
  assert.equal(town.people[0].at, site);
  assert.deepEqual(game.action("A", { op: "placeCamp", at: site }), { town: site });
  assert.equal(game.villages.has(origin), false);
  const node = game.view("A").realm!.resourceNodes.find(node => node.kind === "forage" && node.access !== site &&
    route(game.world, site, node.access, { blocked: at => cliff(game.world, at) }))!;
  assert.ok(node);
  game.action("A", { op: "gather", ids: [`residents:${site}:${site}`], n: 1, node: node.id });
  assert.equal(town.people.filter(worker => worker.gathering?.node === node.id).length, 1);
  const worker = town.people.find(person => person.gathering)!;
  assert.equal(partyEffort(game, [worker], "Forager"), 0.8);
  assert.equal(partyEffort(game, [worker], "Mason"), 0.45);
  worker.at = node.access;
  gatherAt(game, town, worker, worker.gathering!, 0.8, Infinity);
  assert.equal(town.stock.food, 0);
  assert.ok(worker.gathering?.load);
  worker.at = site;
  gatherAt(game, town, worker, worker.gathering!, 0.8, Infinity);
  assert.ok(town.stock.food > 0);

  const granary = neighbors(site).find(at => at !== node.access && !cliff(game.world, at))!;
  town.works.push({ kind: "Granary", at: granary, progress: 1, stock: emptyStock() });
  town.stock.food = 0;
  worker.gathering!.load = { kind: "forage", amount: 3 };
  gatherAt(game, town, worker, worker.gathering!, 0.8, Infinity);
  assert.equal(town.stock.food, 0);
  worker.at = granary;
  gatherAt(game, town, worker, worker.gathering!, 0.8, Infinity);
  assert.equal(town.stock.food, 3);

  const farmer = town.people.find(person => person !== worker)!;
  farmer.job = "Farmer";
  worker.job = "Idle";
  const field = neighbors(site).find(at => at !== granary && dist(site, at) === 1)!;
  farmer.at = field;
  town.crops.push({ at: field, kind: "seeds", quantity: 1, growth: 1, harvestedFood: 2, harvestedSeed: 1 });
  economy(game, town);
  assert.equal(town.stock.food, 3);
  assert.ok(farmer.harvestLoad);
  farmer.at = granary;
  economy(game, town);
  assert.equal(town.stock.food, 5);
  assert.equal(town.stock.seeds, 25);

  const soldier = town.people.find(person => person !== worker && person !== farmer)!;
  soldier.job = soldier.trade = "Infantry";
  const result = game.action("A", {
    op: "dispatch", at: node.access, kind: "Army", job: "all", n: 1,
    food: 0, water: 0, wood: 0, stone: 0, seeds: 0,
  });
  assert.ok(result);
  const company = game.parties.find(party => party.kind === "Army")!;
  assert.ok(company);
  game.action("A", { op: "gather", ids: [company.id], node: node.id });
  assert.equal(company.gathering?.node, node.id);
  assert.equal(partyEffort(game, company.people, "Forager"), 0.45);
  assert.equal(company.path.length, 0);

  const forest = resourcesNear(game, site, 30).find(node => node.kind === "wood")!;
  assert.ok(forest);
  worker.gathering = { node: forest.id };
  worker.at = forest.access;
  takeResource(game, forest, forest.capacity);
  assert.equal(gatherAt(game, town, worker, worker.gathering, 1, Infinity), false);
  game.time += 600;
  assert.ok(resourceAmount(game, forest) > 0);
  assert.equal(gatherAt(game, town, worker, worker.gathering, 1, Infinity), false);
  assert.equal(worker.gathering.depleted, true);
});

test("successive map orders split idle adults and deliver enough supplies to build a Granary", () => {
  const game = new Game(
    { seed: 76392, template: "akitsu", population: 24, solo: true, fieldStart: true },
    () => 0.5,
  );
  const town = game.add("A", "A");
  game.action("A", { op: "claim", site: 8 });
  game.action("A", { op: "start" });
  const home = game.home(town);
  game.action("A", { op: "placeCamp", at: home });
  const view = game.view("A").realm!;
  const group = view.residentGroups.find(group => group.at === home);
  assert.ok(group);

  const { x, z } = xy(home);
  const occupied = occupiedCells(game);
  const buildingSite = [[6, 0], [-6, 0], [0, 6], [0, -6]]
    .map(([dx, dz]) => cell(x + dx, z + dz))
    .find(at => !checkPlacement(game.world, home, "Granary", at, undefined, occupied).reason);
  assert.ok(buildingSite !== undefined);
  game.action("A", { op: "place", kind: "Granary", at: buildingSite });
  const granary = town.works[0];
  assert.equal(granary.progress, 0);
  const initialBuilders = town.people.slice(0, 4);
  game.action("A", { op: "workSite", ids: [group.id], n: 4, at: buildingSite });
  assert.ok(initialBuilders.every(person => person.job === "Builder"));

  for (const [kind, count] of [["wood", 2], ["stone", 2], ["forage", 3], ["water", 3]] as const) {
    const node = view.resourceNodes
      .filter(node => node.kind === kind && node.remaining > 0)
      .sort((a, b) => dist(home, a.access) - dist(home, b.access))
      .find(node => route(game.world, home, node.access, { blocked: at => cliff(game.world, at) }));
    assert.ok(node, `expected a reachable ${kind} point in sight`);
    game.action("A", { op: "gather", ids: [group.id], n: count, node: node.id });
  }
  assert.equal(town.people.filter(person => person.job === "Builder").length, 4);
  assert.ok(initialBuilders.every(person => person.job === "Builder"));
  assert.equal(town.stock.stone, 0);
  assert.equal(town.stock.wood, 0);
  for (let tick = 0; tick < 180 && granary.progress < 1; tick++) game.tick();
  assert.equal(granary.progress, 1);
});

test("a worker the game assigned finds water again after the source runs dry", () => {
  const game = new Game({ seed: 76392, template: "akitsu", population: 24, solo: true, fieldStart: true });
  const town = game.add("A", "A");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  game.action("A", { op: "placeCamp", at: game.home(town) });
  game.action("A", { op: "assign", from: "Idle", to: "Water carrier", n: 4 });
  for (let second = 0; second < 600; second++) game.tick();
  assert.ok(town.stock.water > 0);
});
