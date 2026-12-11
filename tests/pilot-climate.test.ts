import assert from "node:assert/strict";
import { test } from "node:test";
import { recipeFixture } from "../src/mapdefs/recipe-fixture";
import { DEATH_AGE } from "../src/population";
import { Game } from "../src/sim";
import { economy } from "../src/sim/systems/economy";
import { cell, climate, emptyStock, GENERATION, makeWorld, seasonAt, stepSeconds, YEAR } from "../src/world";

const stormSeed = 2075;
const fixture = makeWorld(stormSeed, recipeFixture.id);
const [north, south] = fixture.sites;
function start(seed = stormSeed, site = 0) {
  const world = { ...fixture, seed };
  const game = new Game({ solo: true, population: 8, seed }, () => 0.05, { world, fingerprint: "" });
  const town = game.add("a", "Alder");
  game.action(town.id, { op: "claim", site });
  game.action(town.id, { op: "start" });
  town.stock.food = town.stock.water = 10000;
  return { game, town };
}

test("the Japan clock uses four 300-second seasons while campaign years stay 60 seconds", () => {
  assert.equal(YEAR, 60);
  const names = ["Spring", "Summer", "Autumn", "Winter", "Spring"] as const;
  for (const [index, name] of names.entries()) {
    const boundary = 300 * index;
    assert.deepEqual(seasonAt(fixture, boundary), { name, length: 300, next: boundary + 300 });
    if (index > 0) assert.equal(seasonAt(fixture, boundary - 1).name, names[index - 1]);
  }
});

test("one spring storm starts at 240 and lasts exactly through second 539", () => {
  assert.equal(climate(fixture, north.at, 239), "Clear");
  for (let t = 240; t < 540; t++) assert.equal(climate(fixture, north.at, t), "Storm");
  assert.equal(seasonAt(fixture, 300).name, "Summer");
  assert.equal(climate(fixture, north.at, 540), "Clear");
});

test("northern winters are snowier and regions have independent, reproducible events", () => {
  let northernSnow = 0, southernSnow = 0, blizzards = 0;
  const snow = (weather: string) => weather === "Snow" || weather === "Blizzard";
  for (let seed = 0; seed < 256; seed++) {
    const map = { ...fixture, seed };
    for (let t = 900; t < 1200; t += 15) {
      const a = climate(map, north.at, t), b = climate(map, south.at, t);
      northernSnow += Number(snow(a));
      southernSnow += Number(snow(b));
      blizzards += Number(a === "Blizzard");
    }
  }
  assert.ok(southernSnow > 0 && northernSnow > southernSnow * 2);
  assert.ok(blizzards > 0 && northernSnow > blizzards);
  const trace = (map: typeof fixture, at: number) =>
    Array.from({ length: 1201 }, (_, t) => climate(map, at, t));
  const a = trace(fixture, north.at);
  assert.deepEqual(a, trace({ ...fixture }, north.at));
  assert.deepEqual(a, trace(fixture, cell(25, 20)));
  assert.notDeepEqual(a, trace(fixture, south.at));
  assert.notDeepEqual(a, trace({ ...fixture, seed: stormSeed + 1 }, north.at));
});

test("normal ticks and solo advance agree through a full climate cycle and score at its boundaries", () => {
  const normal = start(), fast = start();
  for (const { game, town } of [normal, fast]) game.owners.set(fixture.capital, town.id);
  for (let season = 1; season <= 4; season++) {
    for (let i = 0; i < 299; i++) normal.game.tick();
    assert.equal(normal.town.score, season - 1);
    normal.game.tick();
    fast.game.action(fast.town.id, { op: "advance", years: 5 });
    assert.equal(normal.game.time, season * 300);
    assert.equal(fast.game.time, normal.game.time);
    assert.equal(fast.game.year, season * 5);
    assert.equal(normal.town.score, season);
    assert.equal(fast.town.score, season);
    assert.equal(normal.game.view(normal.town.id).realm?.weather, fast.game.view(fast.town.id).realm?.weather);
    assert.equal(normal.town.people.length, fast.town.people.length);
    assert.deepEqual(normal.town.stock, fast.town.stock);
  }
});

test("census and travellers stay annual and fever and contacts expire across the season change", () => {
  const { game, town } = start();
  const home = game.home(town);
  town.works.push({ kind: "Gate", at: home, progress: 1, stock: emptyStock() });
  town.people[0].homeTime = GENERATION - YEAR;
  town.people.push(game.person(home, DEATH_AGE - 1));
  for (let i = 0; i < YEAR - 1; i++) game.tick();
  assert.equal(town.births, 0);
  assert.equal(town.ageDeaths, 0);
  assert.equal(town.guests.length, 0);
  game.tick();
  assert.equal(game.year, 1);
  assert.equal(town.births, 1);
  assert.equal(town.ageDeaths, 1);
  assert.equal(town.guests.length, 1);
  assert.equal(seasonAt(game.world, game.time).name, "Spring");

  while (game.time < 290) game.tick();
  game.reward(town, "Fever");
  town.seen.set("last sighting", { at: home, time: game.time, types: [] });
  while (game.time < 304) game.tick();
  const snapshot = () => game.view(town.id).realm;
  assert.equal(seasonAt(game.world, game.time).name, "Summer");
  assert.equal(snapshot()?.sick, true);
  game.tick();
  assert.equal(snapshot()?.sick, false);
  while (game.time < 320) game.tick();
  assert.equal(snapshot()?.contacts.length, 1);
  game.tick();
  assert.equal(snapshot()?.contacts.length, 0);
});

test("drought cuts gathered water and a blizzard slows farm work and marches", () => {
  const { game, town } = start();
  const [worker] = town.people;
  const home = game.home(town);
  function timeWith(weather: "Clear" | "Drought" | "Blizzard") {
    for (let seed = 0; seed < 256; seed++) {
      game.world.seed = seed;
      for (let t = 1; t < 1200; t += 15)
        if (climate(game.world, home, t) === weather) return t;
    }
    throw new Error(`Fixture has no ${weather}`);
  }
  function gather(weather: "Clear" | "Drought") {
    game.time = timeWith(weather);
    worker.at = north.water;
    worker.job = worker.trade = "Water carrier";
    worker.load = 0;
    economy(game, town);
    return worker.load;
  }
  const clearWater = gather("Clear");
  const droughtWater = gather("Drought");
  assert.ok(clearWater > 0 && droughtWater > 0 && droughtWater < clearWater);

  function grow(weather: "Clear" | "Blizzard") {
    game.time = timeWith(weather);
    worker.at = north.forage;
    worker.job = worker.trade = "Farmer";
    town.crops = [{ at: north.forage, kind: "seeds", quantity: 4, growth: 0 }];
    economy(game, town);
    return town.crops[0].growth;
  }
  const clearGrowth = grow("Clear");
  assert.ok(clearGrowth > 0 && grow("Blizzard") < clearGrowth);
  const from = north.at, to = from + 1;
  for (const sea of [false, true])
    assert.ok(stepSeconds(game.world, from, to, sea, "Blizzard") >
      stepSeconds(game.world, from, to, sea, "Snow"));
});
