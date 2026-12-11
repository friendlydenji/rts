import assert from "node:assert/strict";
import { test } from "node:test";
import { jobsOn, MAP_DEFS, workshopProducts } from "../src/mapdefs";
import { recipeFixture } from "../src/mapdefs/recipe-fixture";
import { Game } from "../src/sim";
import { RuleError, type Realm } from "../src/sim/state";
import { economy } from "../src/sim/systems/economy";
import { cell, emptyStock, makeWorld, TEMPLATES, xy } from "../src/world";
import { campaign, type PanelState } from "../web/ui/panels";

const seed = 76392;
function start(template: string) {
  const world = makeWorld(seed, template);
  const game = new Game({ seed, solo: true }, () => 0.5, { world, fingerprint: "" });
  const town = game.add("a", "Alder");
  game.action(town.id, { op: "claim", site: 0 });
  game.action(town.id, { op: "start" });
  const at = game.home(town);
  for (const kind of ["Workshop", "Barracks"] as const)
    town.works.push({ kind, at, progress: 1, stock: emptyStock() });
  town.stock.wood = town.stock.stone = 80;
  return { world, game, town };
}

function panel(game: Game, town: Realm, tab: string) {
  const at = game.home(town);
  const ui: PanelState = { world: game.world, setup: "solo", tab,
    selected: at, land: at, unit: "", connected: true };
  return campaign(game.view(town.id), ui);
}

test("maps without guns reject gun production, recruitment, formation, dispatch, and cargo orders", () => {
  const { game, town, world } = start(recipeFixture.id);
  assert.equal(town.workshop, "carts");
  assert.deepEqual(workshopProducts(world), ["carts"]);
  assert.throws(() => game.action(town.id, { op: "workshop", product: "guns" }), RuleError);
  assert.throws(() => game.action(town.id, {
    op: "assign", from: "Idle", to: "Gunner", n: 1,
  }), RuleError);
  assert.throws(() => game.action(town.id, {
    op: "form", kind: "Army", job: "Gunner", n: 1,
  }), RuleError);
  const home = xy(game.home(town));
  const march = { op: "dispatch", kind: "Army", job: "Gunner", n: 1,
    food: 0, water: 0, at: cell(home.x + 4, home.z) };
  assert.throws(() => game.action(town.id, march), RuleError);

  // An all-professions expedition must also skip a Gunner in stale state.
  const [resident] = town.people;
  resident.job = resident.trade = "Gunner";
  assert.throws(() => game.action(town.id, { ...march, job: "all" }), /Choose enough available adults/);
  resident.job = resident.trade = "Idle";
  game.action(town.id, { op: "form", kind: "Convoy", n: 1 });
  const [convoy] = game.parties;
  town.stock.guns = 1;
  assert.throws(() => game.action(town.id, {
    op: "cargo", id: convoy.id, good: "guns", amount: 1,
  }), RuleError);
  assert.equal(town.stock.guns, 1);
  assert.equal(convoy.stock.guns, 0);
});

test("workshop ticks and player controls use the map's permitted options", () => {
  const { game, town, world } = start(recipeFixture.id);
  game.action(town.id, { op: "workshop", product: "carts" });
  game.action(town.id, { op: "assign", from: "Idle", to: "Artificer", n: 1 });
  // Even a stale workshop setting cannot bypass the restriction in the tick.
  town.workshop = "guns";
  economy(game, town);
  assert.ok(town.stock.carts > 0);
  assert.equal(town.stock.guns, 0);

  const production = panel(game, town, "Production");
  assert.match(production, /id="product"/);
  assert.match(production, /value="carts"/);
  assert.doesNotMatch(production, /value="guns"|>guns</);
  assert.doesNotMatch(panel(game, town, "People"), /Gunner/);
  assert.ok(!jobsOn(world, true).includes("Gunner"));
  assert.ok(jobsOn(world, true).includes("Archer"));
  assert.ok(!game.view(town.id).realm?.workforce.some(({ job }) => job === "Gunner"));
});

test("legacy maps still produce guns and train and field Gunners", () => {
  for (const id of TEMPLATES) assert.equal(MAP_DEFS[id].rules.guns, true);
  const { game, town, world } = start("River Basin");
  assert.equal(town.workshop, "guns");
  assert.deepEqual(workshopProducts(world), ["guns", "carts"]);
  assert.match(panel(game, town, "Production"), /value="guns" selected/);
  assert.match(panel(game, town, "People"), /value="Gunner"/);
  game.action(town.id, { op: "workshop", product: "guns" });
  game.action(town.id, { op: "assign", from: "Idle", to: "Artificer", n: 1 });
  economy(game, town);
  assert.ok(town.stock.guns > 0);
  assert.equal(town.stock.carts, 0);
  game.action(town.id, { op: "assign", from: "Idle", to: "Gunner", n: 1 });
  const trainee = town.people.find((person) => person.job === "Gunner");
  assert.ok(trainee);
  trainee.startingSkill.Gunner = 10;
  town.stock.guns = 1;
  economy(game, town);
  assert.equal(trainee.trade, "Gunner");
  game.action(town.id, { op: "form", kind: "Army", job: "Gunner", n: 1 });
  assert.deepEqual(game.parties[0].people, [trainee]);
});
