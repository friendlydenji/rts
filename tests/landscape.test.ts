import * as T from "three";
import { Vegetation } from "../web/render/three/vegetation";
import test from "node:test";
import assert from "node:assert/strict";
import { Landscape } from "../web/render/three/landscape";
import { Explored } from "../src/world/explored";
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


test("rectangular patches and sight stop at the playable edges", () => {
  const width = 37, height = 67;
  const tiles = new Tiles(STRIDE * height);
  const corner = cell(width - 1, height - 1);
  tiles.elevation[corner] = 42;
  const land = new Landscape({
    width, height, tiles, seed: 76392, template: "River Basin",
    climateType: "Temperate", sites: [], objectives: [], capital: corner,
  });
  try {
    const point = land.point(width - 1, height - 1);
    assert.equal(land.location(point.x, point.z), corner);
    assert.equal(land.sample(width, height).height, land.sample(width - 1, height - 1).height);
    assert.equal(land.mesh.children.length, 6);
    const patch = land.mesh.children.at(-1);
    assert.ok(patch instanceof T.Mesh);
    const uv = patch.geometry.getAttribute("uv");
    assert.equal(uv.getX(uv.count - 1), 1);
    assert.equal(uv.getY(uv.count - 1), 1);
    land.fog([[corner, 2]]);
    const { image } = land.sightTexture;
    assert.equal(image.width, width);
    assert.equal(image.height, height);
    assert.ok(image.data instanceof Uint8Array);
    assert.equal(image.data[(height - 1) * width], 0);
    assert.equal(image.data[width * height - 1], 255);
    assert.equal(image.data.reduce((sum, value) => sum + value, 0), 6 * 255);
  } finally {
    land.dispose();
  }
});

test("3D fog distinguishes remembered terrain from current sight and clears for a lobby", () => {
  const width = 32, height = 40;
  const land = new Landscape({ width, height, seed: 42, template: "River Basin", climateType: "Temperate",
    tiles: new Tiles(STRIDE * height), sites: [], objectives: [], capital: -1 });
  const explored = new Explored(width, height);
  const first = cell(4, 4), next = cell(24, 25);
  try {
    explored.mark([[first, 2]]);
    land.fog([[first, 2]], false, explored);
    assert.equal(land.fogStrength.value, 1);
    assert.equal(land.knownTexture.image.data[4 * width + 4], 255);
    explored.mark([[next, 2]]);
    land.fog([[next, 2]], false, explored);
    assert.equal(land.knownTexture.image.data[4 * width + 4], 255);
    assert.equal(land.sightTexture.image.data[4 * width + 4], 0);
    assert.equal(land.knownTexture.image.data[25 * width + 24], 255);
    assert.equal(land.knownTexture.image.data[0], 0);
    assert.equal(land.fog([], false, explored), true);
    assert.equal(land.fogStrength.value, 1);
    land.fog();
    assert.equal(land.fogStrength.value, 0);
  } finally { land.dispose(); }
});

test("panning across a large map reveals the destination and preserves terrain picking", () => {
  const width = 1024, height = 257;
  const land = new Landscape({
    width, height, seed: 42, template: "River Basin", climateType: "Temperate",
    tiles: new Tiles(STRIDE * height), sites: [], objectives: [], capital: 0,
  });
  const camera = new T.PerspectiveCamera(45, 1, .1, 150);
  const ray = new T.Raycaster();
  try {
    land.mesh.updateMatrixWorld(true);
    for (const x of [40, 970, 40]) {
      const point = land.point(x, 92);
      camera.position.copy(point).add(new T.Vector3(0, 15, 5));
      camera.lookAt(point);
      land.detail(16, camera);
      assert.ok(land.mesh.children.some(region => !region.visible));
      ray.setFromCamera(new T.Vector2(0, 0), camera);
      const hit = ray.intersectObject(land.mesh)[0];
      assert.ok(hit?.object.parent?.visible);
      assert.equal(land.location(hit.point.x, hit.point.z), cell(x, 92));
    }
  } finally {
    land.dispose();
  }
});

test("a far view of a large map draws each region as one mesh", () => {
  const width = 1024, height = 257;
  const land = new Landscape({
    width, height, seed: 42, template: "River Basin", climateType: "Temperate",
    tiles: new Tiles(STRIDE * height), sites: [], objectives: [], capital: 0,
  });
  const drawn = () => {
    let count = 0;
    land.mesh.traverseVisible((node) => { if (node instanceof T.Mesh) count++; });
    return count;
  };
  try {
    const patches = drawn();
    for (const distance of [150, 400]) {
      land.detail(distance);
      assert.equal(drawn(), land.mesh.children.length);
    }
    land.detail(16);
    assert.equal(drawn(), patches);
  } finally {
    land.dispose();
  }
});
