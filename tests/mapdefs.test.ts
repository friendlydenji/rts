import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import {
  MAP_DEFS,
  MAP_IDS,
  MAP_CHOICES, isPlayableMap, defaultMap,
  mapDef,
  maxPlayers,
  seatLimit,
  validMapSize,
} from "../src/mapdefs";
import { cliff } from "../src/settlement";
import { MAP_SIZES, TEMPLATES, makeWorld, seasonAt, YEAR } from "../src/world";
import { MAPS } from "../src/maps";
import { Game } from "../src/sim";

test("every template has a definition and the definition agrees with the layout", () => {
  assert.deepEqual([...MAP_IDS].sort(), [...TEMPLATES].sort());
  for (const id of TEMPLATES) {
    assert.equal(MAP_DEFS[id].id, id);
    assert.equal(MAP_DEFS[id].climate, MAPS[id].climate);
    assert.equal(makeWorld(1, id, 384).climateType, MAP_DEFS[id].climate);
  }
});

test("only Frost Valley has cliffs, heavy snow and an alpine look", () => {
  for (const id of TEMPLATES) {
    const frost = id === "Frost Valley";
    const def = mapDef(id);
    assert.equal(def.rules.cliffs, frost, id);
    assert.equal(def.weather.snow, frost ? 0.82 : 0.43, id);
    assert.equal(def.look.alpine, frost, id);
    assert.equal(def.look.conifers, frost ? 0.87 : 0.19, id);
  }
  assert.equal(mapDef("No such map"), MAP_DEFS["River Basin"]);
});

test("cliffs follow the definition", () => {
  const valley = makeWorld(76392, "Frost Valley", 384);
  const basin = makeWorld(76392, "River Basin", 384);
  const high = (w: typeof valley) => {
    for (let i = 0; i < w.tiles.length; i++)
      if (w.tiles.elevation[i] >= 30 && w.tiles.ground(i) !== "river")
        return i;
    return -1;
  };
  const at = high(valley);
  assert.ok(at >= 0, "the valley has high ground");
  assert.equal(cliff(valley, at), true);
  assert.equal(cliff({ ...basin, tiles: valley.tiles }, at), false);
});

test("seats grow with the map and solo play has one", () => {
  assert.deepEqual(
    MAP_SIZES.map((size) => maxPlayers("River Basin", size)),
    [2, 4, 8],
  );
  assert.equal(validMapSize("River Basin", 500), false);
  assert.equal(maxPlayers("River Basin", 500), 0);
  assert.equal(seatLimit({ template: "Frost Valley", mapSize: 768, solo: true }), 1);
  assert.equal(seatLimit({ template: "Frost Valley", mapSize: 576, solo: false }), 4);
});

test("a room refuses an unknown map size and fills at its seat limit", () => {
  assert.throws(() => new Game({ mapSize: 500 }), /Invalid map size/);
  const game = new Game({ seed: 3, mapSize: 384 });
  game.add("a", "A");
  game.add("b", "B");
  assert.throws(() => game.add("c", "C"), /full|started/);
});

test("winter snow odds come from the map", () => {
  const winter = YEAR * 0.75 + 1;
  for (const id of ["Frost Valley", "River Basin"] as const) {
    const world = makeWorld(5, id, 384);
    assert.equal(seasonAt(world, winter).name, "Winter");
  }
});

test("no code compares a template to a name to decide a rule", () => {
  const files = ["src", "src/sim", "src/sim/orders", "src/sim/systems", "src/world", "web"]
    .flatMap((dir) =>
      readdirSync(dir)
        .filter((f) => f.endsWith(".ts"))
        .map((f) => `${dir}/${f}`),
    );
  for (const file of files)
    assert.doesNotMatch(
      readFileSync(file, "utf8"),
      /template\s*[!=]==\s*["'`]/,
      `${file} compares a template to a name`,
    );
});


test("only the authored pilot is admitted to the release catalogue and prebuilt", async () => {
  const { builtMaps, startupMap, builtSeed } = await import("../src/world/startup-map");
  assert.deepEqual(MAP_CHOICES, [["akitsu", "Akitsu Isles"]]);
  assert.equal(defaultMap, "akitsu");
  assert.ok(isPlayableMap("akitsu"));
  for (const id of [...TEMPLATES, "recipe-fixture", "many-sites-fixture", "unknown"])
    assert.equal(isPlayableMap(id), false);
  assert.deepEqual(builtMaps, [{ template: "akitsu", seed: builtSeed, mapSize: 1536 }]);
  assert.equal(startupMap, builtMaps[0]);
});
