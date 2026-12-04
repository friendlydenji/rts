import test from "node:test";
import assert from "node:assert/strict";
import { Game, efficiency } from "../src/sim";
import {
  YEAR,
  GENERATION,
  TRAINING_STEP,
  REGISTER_SIZE,
  dist,
  emptyStock,
} from "../src/world";

function campaign() {
  const g = new Game(
    { mode: "Territorial Control", minutes: 180, population: 24, seed: 21 },
    () => 0.41,
  );
  for (const [i, id] of ["A", "B"].entries()) {
    g.add(id, id);
    g.action(id, { op: "claim", site: i });
  }
  g.action("A", { op: "start" });
  return g;
}
function advance(g: Game, n: number) {
  for (let i = 0; i < n; i++) g.tick();
}
type Realm = ReturnType<Game["getRealm"]>;
function feedWorkers(g: Game, p: Realm) {
  for (const job of ["Forager", "Water carrier"] as const) {
    const adults = p.people.filter((v) => g.adult(v) && v.job === "Idle");
    const desired = Math.ceil(p.people.length * 0.09);
    const n = Math.min(
      adults.length,
      desired - p.people.filter((v) => v.job === job).length,
    );
    if (n > 0) g.action(p.id, { op: "assign", from: "Idle", to: job, n });
  }
}

test("a founding economy reaches 4,000 before year 200 with age deaths and no migration", (t) => {
  const g = campaign(),
    p = g.getRealm("A"),
    other = g.getRealm("B"),
    checkpoints: number[] = [];
  for (let year = 1; year <= 180; year++) {
    feedWorkers(g, p);
    feedWorkers(g, other);
    advance(g, YEAR);
    if (year % 20 === 0) {
      checkpoints.push(p.people.length);

      assert.equal(p.strain, 0);
    }
  }
  assert.ok(g.ended);
  assert.equal(g.time, 10800);
  assert.ok(p.people.length >= 4000);
  assert.ok(p.ageDeaths > 24);
  assert.equal(24 + p.births - p.ageDeaths, p.people.length);
  const first = g.view(p.id).realm!,
    last = g.view(p.id, first.pages - 1).realm!;
  assert.equal(first.population, p.people.length);
  assert.equal(first.people.length, REGISTER_SIZE);
  assert.equal(
    first.workforce.reduce((n, j) => n + j.adults, 0) + first.children,
    p.people.length,
  );
  assert.notEqual(first.people[0].id, last.people[0].id);
  assert.ok(JSON.stringify(first).length < 40000);
  t.diagnostic(
    "Actual population at twenty-year intervals: " + checkpoints.join(", "),
  );
});

test("town guards participate; deployed troops, civilians and spies do not; returning resumes residence", () => {
  const g = campaign(),
    p = g.getRealm("A"),
    q = g.getRealm("B"),
    home = g.home(p);
  p.stock.food = p.stock.water = q.stock.food = q.stock.water = 100000;
  const remote = g.world.sites[1].at;
  assert.ok(dist(remote, home) > 5);
  // All adult household schedules are synchronised for a controlled comparison.
  for (const person of p.people) person.homeTime = 0;
  for (const v of p.people.slice(0, 4)) {
    v.job = v.trade = "Infantry";
  }
  g.action("A", { op: "form", kind: "Army", job: "Infantry", n: 4 });
  const guards = g.parties[0];
  guards.stock.food = guards.stock.water = 100000;
  g.action("A", { op: "form", kind: "Convoy", n: 5 });
  const away = g.parties[1];
  away.at = remote;
  away.stock.food = away.stock.water = 100000;
  const outdoor = p.people[0];
  outdoor.at = remote;
  for (const realm of [p, q])
    realm.works.push({
      at: g.home(realm),
      kind: "Gate",
      progress: 1,
      stock: emptyStock(),
    });
  // Disable incidental immigration; a dispatched delegation already left the population.
  g.rng = () => 0.9;
  const covert = p.people.filter((v) => v !== outdoor).slice(0, 2);
  // Keep the designated outside worker in the roster while selecting the delegation.
  outdoor.job = "Builder";
  g.action("A", { op: "send", target: "B", n: 2 });
  const departed = new Set(
    [...away.people, ...covert, outdoor].map((v) => v.id),
  );
  advance(g, GENERATION);
  assert.equal(p.births, 16); // 24 - five convoy members - one remote worker - two travellers
  assert.ok(guards.people.every((v) => g.year - v.cohort.born === 40));
  assert.ok(
    away.people.every((v) => v.homeTime === 0 && g.year - v.cohort.born === 40),
  );
  assert.equal(outdoor.homeTime, 0);
  for (const v of p.people.filter((v) => v.parents.length))
    assert.ok(v.parents.every((id) => !departed.has(id)));
  assert.equal(g.view("A").realm!.deployedAway, 5);
  g.action("A", { op: "order", id: away.id, mission: "Return" });
  advance(g, 100);
  assert.equal(away.at, home);
  assert.ok(away.people.every((v) => v.homeTime > 0 && v.homeTime < 100));
});

test("hunger and absence of a second adult prevent births", () => {
  const g = campaign(),
    p = g.getRealm("A");
  for (const person of p.people) person.homeTime = GENERATION;
  advance(g, YEAR);
  assert.equal(p.births, 0);
  p.people.splice(1);
  p.stock.food = p.stock.water = 1000;
  advance(g, YEAR);
  assert.equal(p.births, 0);
});
test("occupations gain exactly 0.1 per 30 productive seconds and pause when the forge lacks supplies", () => {
  const g = campaign(),
    p = g.getRealm("A");
  p.stock.food = p.stock.water = 500;
  p.stock.wood = p.stock.stone = 500;
  p.works.push({
    at: g.home(p),
    kind: "Smithy",
    progress: 1,
    stock: emptyStock(),
  });
  const [a, b] = p.people;
  b.trade = "Infantry";
  g.action("A", { op: "assign", from: "Idle", to: "Blacksmith", n: 2 });
  assert.deepEqual([efficiency(a), efficiency(b)], [0.8, 0.5]);
  advance(g, TRAINING_STEP - 1);
  assert.deepEqual([efficiency(a), efficiency(b)], [0.8, 0.5]);
  advance(g, 1);
  assert.deepEqual([efficiency(a), efficiency(b)], [0.9, 0.6]);
  p.stock.wood = 0;
  advance(g, 30);
  assert.equal(efficiency(b), 0.6);
  p.stock.wood = 500;
  advance(g, 30);
  assert.equal(a.trade, "Blacksmith");
  assert.equal(efficiency(b), 0.7);
  advance(g, 90);
  assert.equal(b.trade, "Blacksmith");
  assert.equal(efficiency(b), 1);
});
