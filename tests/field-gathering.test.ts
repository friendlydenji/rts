import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { emptyStock, dist, neighbors, route } from "../src/world";
import { cliff } from "../src/settlement";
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
