import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { UnitLayer, type UnitSpec } from "../web/render/three/units";
import { figure } from "../web/core/looks";
import { geometryFor } from "../web/render/three/shapes";

const at = (x: number, z = 0) => new T.Vector3(x, 0, z);
const layer = () => new UnitLayer(new T.MeshBasicMaterial());
const unit = (key: string, x: number, color = "#fff"): UnitSpec => ({
  key,
  at: at(x),
  parts: figure(color),
});
const meshes = (units: UnitLayer) =>
  units.group.children.filter(
    (m): m is T.InstancedMesh => m instanceof T.InstancedMesh,
  );

test("an unchanged snapshot changes nothing", () => {
  const units = layer();
  assert.equal(units.sync([unit("a", 3)]), true);
  assert.equal(units.sync([unit("a", 3)]), false);
  assert.equal(units.builds, 1);
});

test("a unit that moves updates its instances without a rebuild", () => {
  const units = layer();
  units.sync([unit("a", 0)]);
  assert.equal(units.sync([unit("a", 4)]), true);
  assert.equal(units.builds, 1);
  const parts = figure("#fff"),
    matrix = new T.Matrix4();
  for (const mesh of meshes(units)) {
    const index = 0;
    mesh.getMatrixAt(index, matrix);
    const first = parts.find((p) => geometryFor(p.shape) === mesh.geometry)!;
    assert.ok(
      Math.abs(new T.Vector3().setFromMatrixPosition(matrix).x - (4 + first.x)) <
        1e-6,
    );
  }
});

test("there is one mesh per geometry and one instance per part", () => {
  const units = layer(),
    parts = figure("#fff");
  units.sync([unit("a", 0), unit("b", 1)]);
  assert.equal(meshes(units).length, new Set(parts.map((p) => p.shape)).size);
  assert.equal(
    meshes(units).reduce((sum, m) => sum + m.count, 0),
    parts.length * 2,
  );
});

test("units that leave are removed and a new look is rebuilt", () => {
  const units = layer();
  units.sync([unit("a", 0), unit("b", 1)]);
  assert.equal(units.size, 2);
  assert.equal(units.sync([unit("a", 0)]), true);
  assert.equal(units.size, 1);
  const builds = units.builds;
  units.sync([unit("a", 0, "#f00")]);
  assert.equal(units.builds, builds + 1);
  units.clear();
  assert.equal(units.group.children.length, 0);
});
