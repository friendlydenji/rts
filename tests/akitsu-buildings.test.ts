import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BUILDING_MODELS, WALL_MODEL } from "../web/core/looks";

type Accessor = { count: number; min?: number[]; max?: number[]; bufferView: number };
type Gltf = {
  nodes: { name: string; mesh: number }[];
  meshes: { name: string; primitives: { attributes: Record<string, number> }[] }[];
  accessors: Accessor[];
  bufferViews: { byteOffset: number; byteLength: number }[];
};

const file = new URL("../web/public/models/Akitsu_Buildings.glb", import.meta.url);
const raw = readFileSync(file);
const jsonLength = raw.readUInt32LE(12);
const gltf = JSON.parse(raw.subarray(20, 20 + jsonLength).toString()) as Gltf;
const binary = raw.subarray(28 + jsonLength);
const floats = (accessor: Accessor) => {
  const view = gltf.bufferViews[accessor.bufferView];
  return new Float32Array(binary.buffer.slice(binary.byteOffset + view.byteOffset, binary.byteOffset + view.byteOffset + view.byteLength));
};

test("the file holds exactly the buildings the game asks for", () => {
  const wanted = new Set<string>([...Object.values(BUILDING_MODELS), WALL_MODEL]);
  assert.deepEqual(new Set(gltf.nodes.map((n) => n.name)), wanted);
  assert.ok(raw.length < 500_000, `file is ${raw.length} bytes`);
});

test("every building stands on the ground, within about a tile, and is properly formed", () => {
  for (const mesh of gltf.meshes) {
    const attributes = mesh.primitives[0].attributes,
      position = gltf.accessors[attributes.POSITION],
      [x0, y0, z0] = position.min!, [x1, y1, z1] = position.max!;
    assert.ok(attributes.NORMAL !== undefined && attributes.COLOR_0 !== undefined, `${mesh.name} lacks normals or colours`);
    assert.ok(Math.abs(y0) < 0.01, `${mesh.name} floats or sinks: ${y0}`);
    assert.ok(y1 > 0.5 && y1 < 1.4, `${mesh.name} is ${y1} tall`);
    const width = x1 - x0, depth = z1 - z0;
    assert.ok(width > 0.5 && width < 1.6 && depth > 0.4 && depth < 1.3, `${mesh.name} is ${width} by ${depth}`);
    assert.ok(Math.abs((x0 + x1) / 2) < 0.1 && Math.abs((z0 + z1) / 2) < 0.12, `${mesh.name} is off centre`);
    assert.ok(position.count % 3 === 0 && position.count / 3 <= 800, `${mesh.name} has ${position.count / 3} triangles`);
    const normals = floats(gltf.accessors[attributes.NORMAL]), colors = floats(gltf.accessors[attributes.COLOR_0]);
    for (const value of [...floats(position), ...normals, ...colors]) assert.ok(Number.isFinite(value));
    for (let i = 0; i < normals.length; i += 3)
      assert.ok(Math.abs(Math.hypot(normals[i], normals[i + 1], normals[i + 2]) - 1) < 1e-3);
    assert.ok(colors.every((c) => c >= 0 && c <= 1));
  }
});

test("no triangle is degenerate, and the top of every building faces up like a roof", () => {
  for (const mesh of gltf.meshes) {
    const attributes = mesh.primitives[0].attributes,
      p = floats(gltf.accessors[attributes.POSITION]),
      n = floats(gltf.accessors[attributes.NORMAL]),
      height = gltf.accessors[attributes.POSITION].max![1];
    let up = 0, down = 0;
    for (let i = 0; i < p.length; i += 9) {
      const ab = [p[i + 3] - p[i], p[i + 4] - p[i + 1], p[i + 5] - p[i + 2]],
        ac = [p[i + 6] - p[i], p[i + 7] - p[i + 1], p[i + 8] - p[i + 2]],
        area = Math.hypot(ab[1] * ac[2] - ab[2] * ac[1], ab[2] * ac[0] - ab[0] * ac[2], ab[0] * ac[1] - ab[1] * ac[0]) / 2;
      assert.ok(area > 1e-9, `${mesh.name} has a degenerate triangle`);
      const top = (p[i + 1] + p[i + 4] + p[i + 7]) / 3 > height * 0.85;
      if (top && Math.abs(n[i + 1]) > 0.3) (n[i + 1] > 0 ? (up += area) : (down += area));
    }
    assert.ok(up > down * 2, `${mesh.name}: the top faces up ${up.toFixed(3)} vs down ${down.toFixed(3)}`);
  }
});
