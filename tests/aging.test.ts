import test from "node:test";
import assert from "node:assert/strict";
import { Game } from "../src/sim";
import { YEAR } from "../src/world";
import { ageStrength, rationFactor } from "../src/population";

function makeCampaign(solo = false) {
  const game = new Game(
    { solo, minutes: 180, population: 24, seed: 21 },
    () => 0.8,
  );
  game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  if (!solo) {
    game.add("B", "Birch");
    game.action("B", { op: "claim", site: 1 });
  }
  game.action("A", { op: "start" });
  return game;
}

test("age bands apply to real rations and residents begin work at 20", () => {
  assert.deepEqual(
    [19, 20, 59, 60, 70, 80, 84, 85].map(ageStrength),
    [0, 1, 1, 1, 0.8, 0.6, 0.6, 0],
  );
  assert.equal(rationFactor(19), 0.5);
  const game = makeCampaign(),
    realm = game.getRealm("A"),
    home = game.home(realm);
  game.time = 70 * YEAR + 9;
  realm.people = [19, 20, 70, 80].map((age) => game.person(home, age));
  assert.strictEqual(realm.people[0].cohort, game.person(home, 19).cohort);
  assert.throws(
    () => game.action("A", { op: "assign", from: "Idle", to: "Forager", n: 4 }),
    /Too few/,
  );
  game.action("A", { op: "assign", from: "Idle", to: "Forager", n: 3 });
  realm.stock.food = realm.stock.water = 100;
  game.tick();
  const adjusted = 0.5 + 1 + 0.8 + 0.6;
  assert.ok(Math.abs(realm.stock.food - (100 - 0.105 * adjusted)) < 1e-8);
  assert.ok(
    Math.abs(realm.stock.water - (100 - 0.105 * 1.3 * adjusted)) < 1e-8,
  );
  const row = game
    .view("A")
    .realm!.workforce.find((row) => row.job === "Forager")!;
  assert.equal(row.adults, 3);
  assert.ok(Math.abs(row.efficiencySum - 0.8 * (1 + 0.8 + 0.6)) < 1e-8);
});

test("formation and split share eligible cohorts proportionally; 80 warns, 85 kills and clears empty forces", () => {
  const game = makeCampaign(),
    realm = game.getRealm("A"),
    home = game.home(realm);
  game.time = 60 * YEAR - 1;
  const elders = Array.from({ length: 12 }, () => game.person(home, 79));
  const younger = Array.from({ length: 12 }, () => game.person(home, 39));
  realm.people = [...elders, ...younger];
  for (const person of realm.people) person.job = person.trade = "Infantry";
  game.action("A", { op: "form", kind: "Army", job: "Infantry", n: 12 });
  const army = game.parties[0];
  assert.equal(
    army.people.filter((person) => person.cohort === elders[0].cohort).length,
    6,
  );
  game.action("A", { op: "split", id: army.id, n: 6 });
  const wing = game.parties.at(-1)!;
  assert.equal(
    wing.people.filter((person) => person.cohort === elders[0].cohort).length,
    3,
  );
  // Put an all-elder cohort in its own formed unit to check retirement offsite.
  army.people = army.people.filter(
    (person) => person.cohort === elders[0].cohort,
  );
  army.at = game.world.capital;
  realm.command = army.id;
  game.tick();
  let view = game.view("A").realm!;
  assert.equal(view.parties.find((row) => row.id === army.id)!.nearDeath, 3);
  assert.match(
    view.reports.map((row) => row.text).join(" "),
    /Replace them within five years/,
  );
  assert.equal(view.ageDeaths, 0);
  assert.ok(
    view.cohorts.some(
      (row) => row.age === 80 && row.civilians === 6 && row.personnel === 6,
    ),
  );
  game.time = 65 * YEAR - 1;
  game.tick();
  view = game.view("A").realm!;
  assert.equal(view.ageDeaths, 12);
  assert.equal(view.command, "");
  assert.ok(!game.parties.includes(army));
  assert.equal(wing.people.length, 3);
  assert.ok(view.cohorts.every((row) => row.age < 85));
});

test("the same infantry headcount deals fewer losses at age 70", () => {
  const damage = (age: number) => {
    const game = makeCampaign(),
      a = game.getRealm("A"),
      b = game.getRealm("B");
    game.time = 70 * YEAR + 1;
    for (const [realm, soldierAge] of [
      [a, age],
      [b, 20],
    ] as const) {
      realm.people = Array.from({ length: 12 }, () => {
        const person = game.person(game.home(realm), soldierAge);
        person.job = person.trade = "Infantry";
        return person;
      });
      game.action(realm.id, {
        op: "form",
        kind: "Army",
        job: "Infantry",
        n: 12,
      });
    }
    game.parties[0].at = game.parties[1].at;
    const target = game.parties[1];
    while (game.time % 6) game.tick();
    return 12 - target.people.length;
  };
  assert.equal(damage(25), 2);
  assert.equal(damage(70), 1);
});

test("solo can advance the same economy without a second player or automatic campaign victory", () => {
  const game = makeCampaign(true),
    realm = game.getRealm("A");
  assert.throws(() => game.add("C", "Cedar"), /Room is full/);
  game.action("A", { op: "assign", from: "Idle", to: "Forager", n: 5 });
  game.action("A", { op: "assign", from: "Idle", to: "Water carrier", n: 5 });
  game.action("A", { op: "advance", years: 5 });
  assert.equal(game.year, 5);
  assert.ok(realm.stock.food > 0 && realm.stock.water > 0);
  game.time = game.opts.minutes * YEAR - 1;
  game.tick();
  assert.equal(game.ended, false);
  const multi = makeCampaign();
  assert.throws(
    () => multi.action("A", { op: "advance", years: 5 }),
    /only available/,
  );
});
