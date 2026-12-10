import test from "node:test";
import assert from "node:assert/strict";
import {
  MAX_CARTS,
  MAX_FIGURES,
  SIGHTED_FIGURES,
  convoyLoad,
  figureCount,
  isCrowd,
  layout,
  signature,
} from "../web/core/formation";

const count = (figures: ReturnType<typeof layout>, role: string) =>
  figures.filter((f) => f.role === role).length;

test("the number of figures follows the people, within limits", () => {
  assert.equal(figureCount(1), 1);
  assert.equal(figureCount(6), 1);
  assert.equal(figureCount(7), 2);
  assert.equal(figureCount(60), 10);
  assert.equal(figureCount(100000), MAX_FIGURES);
  assert.equal(figureCount(undefined), SIGHTED_FIGURES);
});

test("an army without known jobs is drawn as swordsmen", () => {
  const figures = layout({ kind: "Army", people: 30, types: [] });
  assert.equal(figures.length, 5);
  assert.equal(count(figures, "swordsman"), 5);
});

test("jobs decide the roles and mounted troops lead", () => {
  const figures = layout({
    kind: "Army",
    people: 120,
    types: ["Infantry", "Archer", "Cavalry"],
  });
  assert.equal(figures.length, 20);
  assert.ok(count(figures, "rider") >= 6);
  assert.ok(count(figures, "swordsman") >= 6);
  assert.ok(count(figures, "archer") >= 6);
  const front = (role: string) =>
    Math.max(...figures.filter((f) => f.role === role).map((f) => f.z));
  assert.ok(front("rider") > front("swordsman"));
  assert.ok(front("swordsman") > front("archer"));
});

test("a tiny army still shows every role it can", () => {
  const figures = layout({
    kind: "Army",
    people: 12,
    types: ["Archer", "Cavalry", "Infantry"],
  });
  assert.equal(figures.length, 2);
  assert.deepEqual(figures.map((f) => f.role).sort(), ["rider", "swordsman"]);
});

test("a formation is centred on its tile and figures never overlap", () => {
  const figures = layout({ kind: "Army", people: 200, types: ["Infantry"] });
  const z = figures.map((f) => f.z);
  assert.ok(Math.abs(Math.min(...z) + Math.max(...z)) < 1e-9);
  for (let i = 0; i < figures.length; i++)
    for (let j = i + 1; j < figures.length; j++)
      assert.ok(
        Math.hypot(figures[i].x - figures[j].x, figures[i].z - figures[j].z) >
          0.9,
        "two figures stand on the same spot",
      );
});

test("a convoy shows its carts, loaded in proportion, with guards beside them", () => {
  const figures = layout({
    kind: "Convoy",
    people: 20,
    types: [],
    carts: 5,
    load: 0.8,
  });
  assert.equal(count(figures, "cart"), MAX_CARTS);
  assert.ok(count(figures, "swordsman") >= 1);
  assert.ok(figures.filter((f) => f.role === "cart").every((f) => f.load === 0.8));
  assert.equal(layout({ kind: "Convoy", types: [] }).filter((f) => f.role === "cart").length, 1);
});

test("convoy load ignores the carts themselves and stays between 0 and 1", () => {
  assert.equal(convoyLoad({ food: 50, carts: 3 }, 100), 0.5);
  assert.equal(convoyLoad({ food: 500 }, 100), 1);
  assert.equal(convoyLoad({ food: 5 }, 0), 0);
});

test("only armies and convoys are drawn as crowds", () => {
  assert.ok(isCrowd("Army") && isCrowd("Convoy"));
  assert.ok(!isCrowd("Vessel") && !isCrowd("Civilians"));
  assert.deepEqual(layout({ kind: "Vessel", people: 5, types: [] }), []);
});

test("the signature changes with the figures and with nothing else", () => {
  const a = layout({ kind: "Army", people: 30, types: ["Infantry"] }),
    b = layout({ kind: "Army", people: 30, types: ["Infantry"] }),
    c = layout({ kind: "Army", people: 60, types: ["Infantry"] });
  assert.equal(signature(a), signature(b));
  assert.notEqual(signature(a), signature(c));
});
