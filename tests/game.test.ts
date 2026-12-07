import test from "node:test";
import assert from "node:assert/strict";
import { Game } from "../src/sim";
import {
  neighbors,
  CAPITAL_HOLD,
  DURATION,
  MODES,
  TEMPLATES,
  YEAR,
  SEASON,
  climate,
  dist,
  emptyStock,
  makeWorld,
  policy,
  random,
  route,
} from "../src/world";
import type { Building, Job } from "../src/world";
function setup(mode: string = MODES[0]) {
  const g = new Game({ seed: 71, mode, population: 24 }, () => 0.8);
  for (const [i, id] of ["Amber", "Blue"].entries()) {
    g.add(id, id);
    g.action(id, { op: "claim", site: i });
  }
  g.action("Amber", { op: "start" });
  return g;
}
const steps = (g: Game, n: number) => {
  for (let i = 0; i < n; i++) g.tick();
};
function facility(g: Game, id: string, k: Building) {
  const p = g.getRealm(id);
  p.works.push({ at: g.home(p), kind: k, progress: 1, stock: emptyStock() });
}
function troops(g: Game, id: string, n: number, job: Job = "Infantry") {
  const p = g.getRealm(id);
  for (const v of p.people.filter((v) => v.job === "Idle").slice(0, n)) {
    v.job = job;
    v.trade = job;
  }
  g.action(id, { op: "form", n, kind: "Army", job });
  return g.parties.at(-1)!;
}
test("all templates support eight distinct homesteads and continental maps have land paths to the capital", () => {
  for (const t of TEMPLATES)
    for (const seed of [0, 5, 71, 760, 18568]) {
      const w = makeWorld(seed, t);
      assert.equal(new Set(w.sites.map((v) => v.at)).size, 8);
      for (const s of w.sites) {
        if (t !== "Trade Wind Isles") assert.ok(route(w, s.at, w.capital));
        assert.equal(w.tiles.ground(s.water), "river");
        assert.ok(["field", "meadow"].includes(w.tiles.ground(s.forage)));
      }
    }
});
test("founding, direct deliveries, harvest, district and military training work from zero", () => {
  const g = setup(),
    p = g.getRealm("Amber"),
    site = g.world.sites[p.site];
  assert.equal(p.people.length, 24);
  assert.deepEqual(p.stock, { ...emptyStock(), seeds: 24 });
  assert.equal(p.works.length, 0);
  const assign = (to: Job, n: number) =>
    g.action(p.id, { op: "assign", from: "Idle", to, n });
  assign("Forager", 4);
  assign("Water carrier", 4);
  assign("Woodcutter", 3);
  assign("Mason", 2);
  assign("Builder", 2);
  assign("Farmer", 4);
  g.action(p.id, { op: "sow", at: site.forage, kind: "seeds", n: 8 });
  g.action(p.id, { op: "build", kind: "Granary" });
  steps(g, 95);
  assert.ok(g.built(p, "Granary"));
  assert.equal(p.crops.length, 0);
  assert.ok(p.stock.seeds > 16);
  assert.ok(p.stock.food > 0 && p.stock.water > 0);
  for (const kind of ["Smithy", "Barracks"])
    g.action(p.id, { op: "build", kind });
  steps(g, 90);
  assign("Blacksmith", 2);
  steps(g, 42);
  assert.ok(p.stock.arms >= 1);
  assign("Infantry", 1);
  steps(g, 75);
  g.action(p.id, { op: "form", kind: "Army", job: "Infantry", n: 1 });
  const a = g.parties[0];
  g.action(p.id, { op: "load", id: a.id, food: 3, water: 3 });
  assert.equal(a.stock.food, 3);
  g.action(p.id, { op: "disband", id: a.id });
  g.action(p.id, { op: "assign", from: "Infantry", to: "Blacksmith", n: 1 });
  const resident = p.people.find((v) => v.trade === "Infantry")!;
  assert.equal(
    g.view(p.id).realm!.people.find((v) => v.id === resident.id)!.eff,
    0.5,
  );
  p.stock.wood = 10000;
  p.stock.stone = 10000;
  steps(g, 160);
  assert.equal(resident.trade, "Blacksmith");
});
test("geographically equivalent policy, independent annual caps and empirical rates", (t) => {
  const g = setup(),
    p = g.getRealm("Amber"),
    q = g.getRealm("Blue");
  facility(g, p.id, "Gate");
  facility(g, q.id, "Gate");
  Object.assign(g.world.sites[q.site], {
    river: g.world.sites[p.site].river,
    road: g.world.sites[p.site].road,
  });
  assert.deepEqual(
    policy(g.world.sites[p.site], 24),
    policy(g.world.sites[q.site], 24),
  );
  facility(g, p.id, "Gate");
  g.rng = random(880123);
  const total = [0, 0],
    special = [0, 0],
    visits = [0, 0];
  for (let year = 0; year < 1500; year++)
    for (
      let step = 1;
      step <= YEAR / policy(g.world.sites[p.site], 24).interval;
      step++
    ) {
      g.time = year * YEAR + step * 60;
      for (const [i, r] of [p, q].entries()) {
        r.guests = [];
        g.visitors(r);
        for (const v of r.guests) {
          total[i] += v.count;
          visits[i]++;
          if (v.special) special[i]++;
          assert.ok(v.count <= 2);
        }
        assert.ok(r.offered <= policy(g.world.sites[r.site], 24).annualCap);
      }
    }
  t.diagnostic(
    `Natural settlers offered in 1,500 years: ${total.join(" / ")}. Special events per visit: ${special.map((n, i) => ((100 * n) / visits[i]).toFixed(2) + "%").join(" / ")}.`,
  );
  assert.ok(Math.abs(total[0] - total[1]) / total[0] < 0.05);
  for (let i = 0; i < 2; i++)
    assert.ok(special[i] / visits[i] > 0.035 && special[i] / visits[i] < 0.075);
});
test("covert party indistinguishable at gate, no remote control, returns exactly one or exposes sender", () => {
  for (const detected of [false, true]) {
    const g = setup(),
      p = g.getRealm("Amber"),
      q = g.getRealm("Blue");
    facility(g, p.id, "Gate");
    facility(g, q.id, "Gate");
    q.stock.water = 4;
    g.action(p.id, { op: "send", target: q.id, n: 6 });
    assert.equal(p.people.length, 18);
    assert.equal(q.offered, 0);
    const guest = q.guests[0];
    g.time = guest.due;
    g.visitors(q);
    const publicGuest = g
      .view(q.id)
      .realm!.guests.find((v) => v.id === guest.id)!;
    assert.deepEqual(Object.keys(publicGuest).sort(), [
      "id",
      "inspected",
      "phase",
    ]);
    assert.equal(g.view(p.id).realm!.parties.length, 0);
    assert.equal("offered" in g.view(q.id).realm!, false);
    if (detected) {
      g.rng = () => 0;
      g.action(q.id, { op: "guest", id: guest.id, choice: "Inspect" });
      assert.ok(q.reports[0].text.includes("Amber"));
      assert.equal(p.people.length, 18);
      assert.equal(q.guests.length, 0);
    } else {
      g.action(q.id, { op: "guest", id: guest.id, choice: "Welcome" });
      g.time = guest.due;
      g.visitors(q);
      assert.equal(p.people.length, 18);
      g.time = guest.due;
      g.visitors(q);
      assert.equal(p.people.length, 19);
      assert.equal(q.people.length, 29);
      assert.match(p.reports[0].text, /observed/);
    }
  }
});
test("rare seed, breeding livestock, disease, tech and inherited traits affect live simulation", () => {
  const g = setup(),
    p = g.getRealm("Amber");
  g.reward(p, "Rye seed");
  g.reward(p, "Breeding ewes");
  g.reward(p, "Workshop design");
  g.reward(p, "Fever");
  assert.equal(p.stock.rye, 4);
  assert.equal(p.stock.sheep, 2);
  assert.ok(p.tech && p.sick > 0);
  facility(g, p.id, "Stable");
  p.stock.food = 500;
  p.stock.water = 500;
  p.people.forEach((v) => (v.trait = "Dexterous"));
  p.people[0].job = "Herdsman";
  steps(g, YEAR);
  assert.ok(p.stock.sheep > 2);
  const child = p.people.find((v) => v.cohort.born === g.year)!;
  assert.equal(child.trait, "Dexterous");
  assert.equal(child.parents.length, 2);
  const seen = new Set<string>();
  for (const template of TEMPLATES)
    for (let seed = 0; seed < 3; seed++) {
      const w = makeWorld(seed, template);
      for (let t = 0; t < 2000; t += SEASON) seen.add(climate(w, w.capital, t));
    }
  assert.deepEqual([...seen].sort(), [
    "Clear",
    "Drought",
    "Rain",
    "Snow",
    "Storm",
    "Wind",
  ]);
});
test("sight, tower reports, scout estimates and independent fronts", () => {
  const g = setup(),
    p = g.getRealm("Amber"),
    q = g.getRealm("Blue");
  const scout = troops(g, p.id, 2, "Scout"),
    wing = troops(g, q.id, 3),
    other = troops(g, q.id, 3, "Archer");
  wing.at = scout.at + 1;
  other.at = g.home(q);
  facility(g, p.id, "Watchtower");
  g.tick();
  const view = g.view(p.id).realm!;
  assert.equal(view.contacts.length, 1);
  assert.deepEqual(view.contacts[0].types, ["Infantry"]);
  assert.equal("people" in view.contacts[0], false);
  g.action(p.id, { op: "scout", id: scout.id });
  assert.match(p.reports[0].text, /estimate/);
  g.action(p.id, { op: "command", id: scout.id });
  const pos = other.at;
  g.action(q.id, {
    op: "order",
    id: other.id,
    mission: "March",
    at: g.world.capital,
  });
  g.tick();
  assert.notEqual(other.at, pos);
  g.action(p.id, { op: "command", id: "" });
  assert.equal(p.command, "");
});
test("an intercepted supply convoy cannot deliver cargo; ships can be sunk", () => {
  const g = setup(),
    p = g.getRealm("Amber"),
    q = g.getRealm("Blue"),
    army = troops(g, p.id, 2),
    raiders = troops(g, q.id, 6);
  p.stock.food = 30;
  p.stock.water = 30;
  g.action(p.id, { op: "form", kind: "Convoy", n: 1 });
  const convoy = g.parties.at(-1)!;
  g.action(p.id, { op: "load", id: convoy.id, food: 8, water: 8 });
  convoy.at = g.home(q);
  g.time = 5;
  g.tick();
  assert.ok(!g.parties.includes(convoy));
  assert.equal(army.stock.food, 0);
  const divers = troops(g, p.id, 2, "Diver");
  p.stock.boats = 1;
  q.stock.boats = 1;
  for (const v of q.people.filter((v) => v.job === "Idle").slice(0, 1)) {
    v.job = v.trade = "Infantry";
  }
  g.action(q.id, { op: "form", kind: "Vessel", job: "Infantry", n: 1 });
  const ship = g.parties.at(-1)!;
  divers.at = neighbors(ship.at).find(
    (at) => g.world.tiles.ground(at) !== "river",
  )!;
  g.rng = () => 0;
  g.action(p.id, { op: "dive", id: divers.id });
  steps(g, 12);
  g.action(p.id, { op: "dive", id: divers.id });
  steps(g, 6);
  assert.ok(!g.parties.includes(ship));
  assert.ok(raiders.people.length);
});
test("three victory paths, surrender, time limit and draws", () => {
  for (const mode of MODES) {
    const g = setup(mode);
    g.time = DURATION - 1;
    g.tick();
    assert.equal(g.winner, "Draw");
  }
  const c = setup(MODES[0]);
  c.owners.set(c.world.capital, "Amber");
  c.capitalOwner = "Amber";
  c.streak = CAPITAL_HOLD - 1;
  c.tick();
  assert.equal(c.winner, "Amber");
  const t = setup(MODES[2]);
  t.time = DURATION - 1;
  t.owners.set(t.world.objectives[1], "Blue");
  t.tick();
  assert.equal(t.winner, "Blue");
  const g = setup(MODES[1]),
    a = troops(g, "Amber", 4);
  a.at = g.home(g.getRealm("Blue"));
  a.mission = "Engage";
  steps(g, 21);
  assert.equal(g.winner, "Amber");
  const s = setup();
  s.action("Blue", { op: "surrender" });
  assert.equal(s.winner, "Amber");
});

test("boatyards reach navigable water; embarkation and landing preserve population and cargo", () => {
  const g = setup(),
    p = g.getRealm("Amber");
  g.action(p.id, { op: "build", kind: "Boatyard" });
  const yard = p.works[0],
    port = g.port(p);
  assert.equal(dist(yard.at, port), 1);
  p.stock.boats = 1;
  const passengers = troops(g, p.id, 3);
  const crew = p.people.find((v) => v.job === "Idle")!;
  crew.trade = crew.job = "Infantry";
  g.action(p.id, { op: "form", kind: "Vessel", job: "Infantry", n: 1 });
  const vessel = g.parties.at(-1)!;
  passengers.at = yard.at;
  passengers.stock.food = 7;
  g.action(p.id, { op: "board", id: passengers.id, target: vessel.id });
  assert.equal(vessel.people.length, 4);
  assert.equal(vessel.stock.food, 7);
  g.action(p.id, { op: "land", id: vessel.id, n: 3, at: yard.at });
  const landed = g.parties.at(-1)!;
  assert.equal(landed.people.length, 3);
  assert.equal(landed.stock.food + vessel.stock.food, 7);
  assert.equal(vessel.people.length, 1);
});
test("eight founding economies survive a full 80-minute territorial campaign in simulation time", () => {
  const g = new Game(
    {
      mapSize: 768,
      population: 24,
      mode: "Territorial Control",
      template: "Tidal Coast",
      seed: 566,
    },
    random(334),
  );
  for (let i = 0; i < 8; i++) {
    g.add(String(i), "Lord " + i);
    g.action(String(i), { op: "claim", site: i });
  }
  g.action("0", { op: "start" });
  for (const p of g.players.values()) {
    for (const [to, n] of [
      ["Forager", 4],
      ["Water carrier", 4],
      ["Woodcutter", 3],
      ["Mason", 2],
      ["Builder", 2],
      ["Farmer", 4],
    ] as const)
      g.action(p.id, { op: "assign", from: "Idle", to, n });
    g.action(p.id, {
      op: "sow",
      at: g.world.sites[p.site].forage,
      kind: "seeds",
      n: 8,
    });
    g.action(p.id, { op: "build", kind: "Gate" });
  }
  for (let elapsed = 0; elapsed < DURATION; elapsed += YEAR) {
    for (const p of g.players.values())
      for (const to of ["Forager", "Water carrier"]) {
        const n = Math.min(
          p.people.filter((v) => v.job === "Idle" && g.adult(v)).length,
          Math.ceil(p.people.length * 0.09) -
            p.people.filter((v) => v.job === to).length,
        );
        if (n > 0) g.action(p.id, { op: "assign", from: "Idle", to, n });
      }
    steps(g, YEAR);
  }
  assert.equal(g.time, 4800);
  assert.ok(g.ended);
  assert.equal(g.winner, "Draw");
  for (const p of g.players.values()) {
    assert.ok(p.people.length >= 24);
    assert.ok(g.built(p, "Gate"));
    assert.ok(p.stock.food > 0 && p.stock.water > 0);
  }
});

test("closed gates suspend offers and a constructed wagon increases a convoy's cargo capacity", () => {
  const g = setup(),
    p = g.getRealm("Amber");
  facility(g, p.id, "Gate");
  facility(g, p.id, "Workshop");
  g.action(p.id, { op: "gatePolicy", open: false });
  g.rng = () => 0;
  g.time = 60;
  g.visitors(p);
  assert.equal(p.guests.length, 0);
  g.action(p.id, { op: "gatePolicy", open: true });
  g.time = 120;
  g.visitors(p);
  assert.equal(p.guests.length, 1);
  g.action(p.id, { op: "workshop", product: "carts" });
  p.stock.wood = 100;
  p.stock.stone = 100;
  g.action(p.id, { op: "assign", from: "Idle", to: "Artificer", n: 1 });
  steps(g, 30);
  assert.ok(p.stock.carts >= 1);
  g.action(p.id, { op: "form", kind: "Convoy", n: 1 });
  const wagon = g.parties.at(-1)!;
  assert.equal(wagon.stock.carts, 1);
  assert.equal(g.capacity(wagon), 72);
  g.action(p.id, { op: "disband", id: wagon.id });
  assert.ok(p.stock.carts >= 1);
});
