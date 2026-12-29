import assert from "node:assert/strict";
import test from "node:test";
import { BUILDINGS, type Building } from "../src/world";
import {
  BUILDING_MODELS, CITY_HOME_YAW, WALL_MODEL, wallYaw, cartLook, cityLook, districtParts, figure, flagParts, horseLook, hutParts, vesselHull, wallTile,
} from "../web/core/looks";

test("a figure keeps its parts, colors and shared look", () => {
  const model = figure("#f00");
  assert.deepEqual(
    model.map(({ shape, c }) => [shape, c]),
    [
      ["trunk", "#4e493b"], ["trunk", "#f00"], ["trunk", "#4e493b"], ["trunk", "#f00"],
      ["trunk", "#f00"], ["sphere", "#c99a70"], ["sphere", "#574c3b"],
    ],
  );
  assert.equal(figure("#f00"), model);
  assert.equal(figure("#f00", 2)[0].sy, model[0].sy * 2);
  assert.deepEqual(flagParts("#f00").map((p) => p.c), ["#594d3b", "#f00"]);
  assert.deepEqual([vesselHull.shape, vesselHull.c], ["sphere", "#795936"]);
});

test("completed and unfinished buildings keep their parts and colors", () => {
  const regular = ["#ddc49b", "#a25942", "#574f40"];
  const industry = ["#cdb69a", "#8f4f36"];
  const tower = ["#b3a88d", "#a25942", "#574f40", "#594d3b", "#a25942"];
  const completed: Record<Building, string[]> = {
    Housing: regular, Walls: ["#aaa092"], Granary: industry, Barracks: ["#cdb69a", "#536363"],
    Smithy: [...industry, "#74665c"], Workshop: [...industry, "#74665c"],
    Boatyard: ["#ddc49b", "#548185", "#574f40"], Stable: industry,
    Gate: tower, Watchtower: tower, "Field depot": regular,
  };
  for (const kind of BUILDINGS) {
    for (const complete of [true, false]) {
      const parts = kind === "Walls" ? [wallTile(complete)] : districtParts(kind, complete);
      const expected = complete || kind === "Walls"
        ? completed[kind]
        : kind === "Gate" || kind === "Watchtower"
          ? ["#b3a88d", "#947f5d", "#574f40", "#594d3b", "#947f5d"]
          : ["#ddc49b", "#947f5d", "#574f40"];
      assert.deepEqual(parts.map((p) => p.c), expected, kind);
    }
  }
  assert.deepEqual(hutParts("#d4b983", "Capital").map((p) => p.c), [
    "#b3a88d", "#d4b983", "#574f40", "#594d3b", "#d4b983",
  ]);
});

test("horses retain the four coats, saddle, and articulated legs", () => {
  const coats = [0x7b5a3c, 0x4a3426, 0xb08a5a, 0xdcd5c6];
  for (const [variant, coat] of coats.entries()) {
    const horse = horseLook(variant, true);
    assert.deepEqual(horse.body.map((p) => p.c), [coat, coat, coat, 0x2b2018, 0x2b2018, 0x7a2f2a]);
    assert.deepEqual(horse.legs.map((leg) => leg.parts.map((p) => p.c)), Array.from({ length: 4 }, () => [coat, 0x2b2018]));
  }
});

test("cart wheels and load thresholds keep their parts and colors", () => {
  const light = cartLook(0, 0);
  assert.deepEqual(light.body.map((p) => p.c), [0x7a5a36, 0x6b4a2b, 0x6b4a2b, 0x6b4a2b, 0x6b4a2b]);
  assert.deepEqual(light.wheels.map((wheel) => wheel.parts.map(({ shape, c }) => [shape, c])), [
    [["wheel", 0x4a3320], ["box", 0x7a5a36], ["box", 0x7a5a36]],
    [["wheel", 0x4a3320], ["box", 0x7a5a36], ["box", 0x7a5a36]],
  ]);
  assert.equal(light.puller.body.length, 5);
  assert.deepEqual(light.cargo, []);
  assert.deepEqual(cartLook(0, 0.5).cargo.map((p) => p.c), [0xd9c9a2, 0xd9c9a2, 0xd9c9a2]);
  assert.deepEqual(cartLook(0, 1).cargo.map((p) => p.c), [...Array(6).fill(0xd9c9a2), 0x8f6c3b, 0xcbbd9c]);
});

test("legacy cities keep their roads, houses, fields and wall colors", () => {
  const city = cityLook(60, false);
  const fortified = cityLook(60, true);
  assert.equal(city.filter((feature) => feature.kind === "field").length, 6);
  const colors = (model: ReturnType<typeof cityLook>) =>
    model.flatMap((feature) => feature.kind === "model" ? feature.parts.map((p) => p.c) : []);
  assert.equal(colors(city).length, 29 + 13 * 3);
  assert.deepEqual(colors(city).slice(0, 4), ["#a69b7b", "#ac9e7b", "#a69b7b", "#ac9e7b"]);
  const perimeter = colors(fortified).slice(colors(city).length);
  assert.equal(perimeter.length, 130);
  assert.equal(perimeter.filter((color) => color === "#c1b5a0").length, 66);
  assert.equal(perimeter.filter((color) => color === "#80786b").length, 64);
});

test("every kind of building has a model, and the walls have their own", () => {
  for (const kind of BUILDINGS) assert.ok(kind === "Walls" ? WALL_MODEL : BUILDING_MODELS[kind], kind);
  assert.equal(BUILDING_MODELS.House, BUILDING_MODELS.Housing);
});

test("the homes of a city are marked so they can be drawn as models", () => {
  for (const population of [0, 60, 400]) {
    const homes = cityLook(population, true).filter((feature) => feature.kind === "model" && feature.home);
    assert.equal(homes.length, Math.min(24, 8 + Math.floor(population / 12)));
  }
  assert.ok(Math.abs(CITY_HOME_YAW - Math.PI / 2) < 1e-12);
});

test("a wall tile lies along the line through its neighbours", () => {
  const point = (x: number, z: number) => ({ x, z });
  // The model's long side runs along x; a turn of yaw sends x to (cos, -sin).
  const along = (yaw: number) => [Math.cos(yaw), -Math.sin(yaw)];
  assert.deepEqual(along(wallYaw(point(0, 0), point(5, 0))).map((v) => +v.toFixed(6)), [1, 0]);
  assert.deepEqual(along(wallYaw(point(3, 1), point(3, 6))).map((v) => +v.toFixed(6)), [0, 1]);
  assert.deepEqual(along(wallYaw(point(0, 0), point(4, 4))).map((v) => +v.toFixed(6)), [0.707107, 0.707107]);
  assert.equal(wallYaw(point(2, 2), point(2, 2)), 0);
});
