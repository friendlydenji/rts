import test from "node:test";
import assert from "node:assert/strict";
import { Game } from "../src/sim";
import {
  TERRAINS,
  climate,
  makeWorld,
  TEMPLATES,
  seasonAt,
  SEASON,
  YEAR,
  route,
} from "../src/world";

test("temperate maps have winter snow; tropical maps have rainy and dry seasons and no snow", () => {
  for (const template of TEMPLATES) {
    const world = makeWorld(76392, template);
    const tropical = world.climateType === "Tropical";
    const seasons = [0, 15, 30, 45].map((t) => seasonAt(world, t).name);
    assert.deepEqual(
      seasons,
      tropical
        ? ["Dry season", "Dry season", "Wet season", "Wet season"]
        : ["Spring", "Summer", "Autumn", "Winter"],
    );
    assert.equal(seasonAt(world, YEAR).name, seasons[0]);
    let snow = 0,
      wetRain = 0,
      dryRain = 0;
    for (let time = 0; time < YEAR * 30; time += SEASON)
      for (const site of world.sites) {
        const weather = climate(world, site.at, time);
        const name = seasonAt(world, time).name;
        if (weather === "Snow") {
          snow++;
          assert.equal(name, "Winter");
        }
        if (weather === "Rain" || weather === "Storm") {
          if (name === "Wet season") wetRain++;
          if (name === "Dry season") dryRain++;
        }
      }
    if (tropical) {
      assert.equal(snow, 0);
      assert.ok(wetRain > 2 * dryRain);
    } else assert.ok(snow > 0);
  }
});

test("two islands have distinct landmasses, sandy beaches and connected naval routes", () => {
  for (const mapSize of [384, 576, 768]) {
    const game = new Game({
      template: "Trade Wind Isles",
      mapSize,
      seed: 76392,
    });
    const a = game.add("a", "Alder"),
      b = game.add("b", "Northmere");
    game.action("a", { op: "claim", site: 0 });
    game.action("b", { op: "claim", site: 1 });
    game.action("a", { op: "start" });
    assert.equal(route(game.world, game.home(a), game.home(b)), null);
    assert.ok(game.world.tiles.kind.includes(TERRAINS.indexOf("beach")));
    for (const id of ["a", "b"]) {
      game.action(id, { op: "build", kind: "Boatyard" });
      assert.ok(game.getRealm(id).works.some((w) => w.kind === "Boatyard"));
    }
    assert.ok(route(game.world, game.port(a), game.port(b), { sea: true }));
  }
});

test("alpine terrain has significantly higher ridges than the river basin", () => {
  const valley = makeWorld(76392, "Frost Valley"),
    basin = makeWorld(76392, "River Basin");
  const highest = (world: typeof valley) =>
    world.tiles.elevation.reduce((max, h) => Math.max(max, h), 0);
  assert.ok(highest(valley) > 3 * highest(basin));
});
