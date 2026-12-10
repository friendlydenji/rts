import test from "node:test";
import assert from "node:assert/strict";
import { Game } from "../src/sim";
import {
  cell,
  MAP_SIZES,
  makeWorld,
  route,
  Tiles,
  STRIDE,
  stepSeconds,
  YEAR,
  type Weather,
  type World,
} from "../src/world";

const seed = 76392;
function seconds(
  world: World,
  start: number,
  path: number[],
  sea: boolean,
  weather: Weather,
) {
  let at = start,
    duration = 0;
  for (const next of path) {
    duration += stepSeconds(world, at, next, sea, weather);
    at = next;
  }
  return Math.ceil(duration);
}

test("an unobstructed diagonal costs the length of the hypotenuse", () => {
  const tiles = new Tiles(3 * STRIDE);
  const world: World = {
    width: 3, height: 3, tiles, seed: 1, template: "River Basin",
    climateType: "Temperate", sites: [], objectives: [], capital: 0,
  };
  const from = cell(0, 0), side = cell(1, 0), diagonal = cell(1, 1);
  for (const at of [from, side, cell(0, 1), diagonal]) tiles.setGround(at, "meadow");
  assert.deepEqual(route(world, from, diagonal), [diagonal]);
  const axial = stepSeconds(world, from, side, false, "Clear");
  assert.ok(Math.abs(stepSeconds(world, from, diagonal, false, "Clear") / axial - Math.SQRT2) < 1e-12);
});

test("long land and coastal routes reach the requested time scales in adverse weather", (t) => {
  for (const size of MAP_SIZES) {
    const inland = makeWorld(seed, "Frost Valley", size);
    const land = inland.sites[0].at,
      destination = inland.sites[4].at;
    const march = route(inland, land, destination)!;
    const clear = seconds(inland, land, march, false, "Clear");
    const rain = seconds(inland, land, march, false, "Rain");
    const snow = seconds(inland, land, march, false, "Snow");
    assert.ok(YEAR <= rain && rain < snow && snow <= 2 * YEAR);
    assert.ok(clear < rain);

    const coast = makeWorld(seed, "Tidal Coast", size);
    const shore = cell(size - 2, 4),
      farShore = cell(size - 2, size - 5);
    const voyage = route(coast, shore, farShore, { sea: true })!;
    const calm = seconds(coast, shore, voyage, true, "Clear");
    const storm = seconds(coast, shore, voyage, true, "Storm");
    assert.ok(calm < storm && storm >= 3 * YEAR && storm <= 4 * YEAR);
    t.diagnostic(
      `${size}  land clear/rain/snow: ${clear}/${rain}/${snow}s, sea clear/storm: ${calm}/${storm}s`,
    );
  }
});

test("a vessel sails the same route under live seasonal weather and reaches its destination", () => {
  const game = new Game({
    template: "Tidal Coast",
    mapSize: 384,
    seed,
    solo: true,
  });
  const realm = game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  realm.people[0].job = realm.people[0].trade = "Infantry";
  realm.stock.boats = 1;
  game.action("A", { op: "form", kind: "Vessel", job: "Infantry", n: 1 });
  const crew = game.parties[0];
  crew.at = cell(382, 4);
  crew.stock.food = crew.stock.water = 12;
  const destination = cell(382, 379);
  game.action("A", {
    op: "order",
    id: crew.id,
    mission: "March",
    at: destination,
  });
  const initialETA = game.view("A").realm!.parties[0].eta;
  assert.ok(initialETA > 0);
  while (crew.at !== destination && game.time < 4 * YEAR) game.tick();
  assert.equal(crew.at, destination);
  assert.equal(game.view("A").realm!.parties[0].eta, 0);
  assert.ok(game.time > YEAR && crew.stock.food < 12);
});
