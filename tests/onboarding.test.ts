import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { cell, xy } from "../src/world";
import { constructionStatus, firstSteps, starterOrders } from "../web/core/onboarding";

test("a founding town can complete the first granary with the suggested jobs", () => {
  const game = new Game({ seed: 76392, template: "akitsu", population: 24, solo: true });
  game.add("A", "A");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  const realm = () => game.view("A").realm!;
  const home = realm().town;
  const { x, z } = xy(home);
  game.action("A", { op: "place", kind: "Granary", at: cell(x + 6, z - 2), town: home });
  const granary = realm().works.find(work => work.kind === "Granary")!;
  assert.deepEqual(constructionStatus(granary, realm()), {
    percent: 0, text: "No builders assigned · Out of wood and stone", blocked: true,
  });
  const orders = starterOrders(realm());
  assert.deepEqual(orders.map(({ to, n }) => [to, n]), [
    ["Water carrier", 4], ["Forager", 4], ["Woodcutter", 3], ["Mason", 2], ["Builder", 2],
  ]);
  for (const order of orders) game.action("A", order);
  assert.deepEqual(starterOrders(realm()), []);
  for (let second = 0; second < 300 && granary.progress < 1; second++) game.tick();
  assert.equal(granary.progress, 1);
  assert.equal(constructionStatus(granary, realm()).text, "Complete");
  assert.ok(firstSteps(realm()).every(step => step.done));
});

test("a build can continue with a fraction of its materials in stock", () => {
  const work = { kind: "Granary", progress: 0.5 } as const;
  const status = constructionStatus(work, {
    stock: { wood: 0.1, stone: 0.2 },
    workforce: [{ job: "Builder", adults: 1, efficiencySum: 1, proficient: 1 }],
  });
  assert.deepEqual(status, { percent: 50, text: "In progress", blocked: false });
});
