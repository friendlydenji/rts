import * as T from "three";
import { Vegetation } from "../web/render/three/vegetation";
import test from "node:test";
import assert from "node:assert/strict";
import { Landscape } from "../web/render/three/landscape";
import { cell, makeWorld, STRIDE, TEMPLATES, Tiles, xy, type World } from "../src/world";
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

test("vegetation places the same trees for the same terrain and camera", () => {
  const tiles = new Tiles(STRIDE * 48);
  for (let z = 0; z < 48; z++)
    for (let x = 0; x < 48; x++) tiles.setGround(cell(x, z), "forest");
  const terrain: World = {
    width: 48, height: 48, seed: 76392, template: "River Basin",
    climateType: "Temperate", tiles, sites: [], objectives: [], capital: 0,
  };
  const positions = (winter: boolean) => {
    const land = new Landscape(terrain);
    const canopy = new T.Texture();
    const vegetation = new Vegetation(land, canopy);
    const camera = new T.PerspectiveCamera(50, 1, 0.1, 3500);
    camera.position.set(15, 70, 20);
    camera.lookAt(0, 0, 0);
    try {
      while (vegetation.update(camera, winter)) {
        // Each update creates at most four visible groves.
      }
      return vegetation.group.children.flatMap((child) => {
        if (!(child instanceof T.Mesh) || !child.visible) return [];
        return [child.geometry.getAttribute("tree").array.slice()];
      });
    } finally {
      vegetation.dispose();
      canopy.dispose();
      land.dispose();
    }
  };
  const summer = positions(false);
  assert.ok(summer.some((grove) => grove.length > 0));
  assert.deepEqual(summer, positions(true));
});
