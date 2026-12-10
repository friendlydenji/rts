import test from "node:test";
import assert from "node:assert/strict";
import { Landscape } from "../web/landscape";
import { makeWorld, TEMPLATES, xy } from "../src/world";
test("every founding site, farm, crossing and navigation location remains selectable on the continuous landscape", () => {
  for (const name of TEMPLATES) {
    const world = makeWorld(76392, name),
      land = new Landscape(world);
    for (let i = 0; i < world.tiles.length; i++) {
      if (xy(i).x >= world.width) continue;
      const { x, z } = xy(i),
        point = land.point(x, z);
      assert.equal(land.location(point.x, point.z), i);
      assert.ok(Number.isFinite(point.y));
      assert.equal(
        land.sample(x, z).shore,
        ["river", "bridge"].includes(world.tiles.ground(i)) ? 0 : 1,
      );
    }
    land.fog([[world.sites[0].at,10]]);
    land.fog();
    land.dispose();
  }
});
