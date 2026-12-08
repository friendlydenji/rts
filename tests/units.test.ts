import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { UnitLayer, type UnitSpec } from "../web/units";
import { figure, formation } from "../web/shapes";

const at = (x: number, z = 0) => new T.Vector3(x, 0, z);
const layer = () => new UnitLayer(new T.MeshBasicMaterial());
const unit = (
  key: string,
  x: number,
  extra: Partial<UnitSpec> = {},
): UnitSpec => ({
  key,
  at: at(x),
  parts: figure("#fff"),
  ...extra,
});

test("a new unit appears where it stands", () => {
  const units = layer();
  assert.equal(units.sync([unit("a", 3)], 0), true);
  assert.deepEqual(units.current("a")!.toArray(), [3, 0, 0]);
  assert.equal(units.step(10), false);
});

test("an unchanged snapshot changes nothing", () => {
  const units = layer();
  units.sync([unit("a", 3, { glide: true })], 0);
  assert.equal(units.sync([unit("a", 3, { glide: true })], 1000), false);
});

test("a gliding unit follows the walked route", () => {
  const units = layer();
  units.sync([unit("a", 0, { glide: true })], 0);
  const route = [at(0), at(2), at(2, 2)];
  units.sync([{ ...unit("a", 0, { glide: true }), at: at(2, 2), route }], 1000);
  assert.equal(units.step(1000), true);
  assert.deepEqual(units.current("a")!.toArray(), [0, 0, 0]);
  units.step(1500);
  assert.deepEqual(units.current("a")!.toArray(), [2, 0, 0]);
  units.step(2000);
  assert.deepEqual(units.current("a")!.toArray(), [2, 0, 2]);
  assert.equal(units.step(3000), false);
});

test("a long step is a jump, and a unit without glide jumps too", () => {
  const units = layer();
  units.sync([unit("a", 0, { glide: true }), unit("b", 0)], 0);
  units.sync([unit("a", 90, { glide: true }), unit("b", 1)], 1000);
  assert.equal(units.current("a")!.x, 90);
  assert.equal(units.current("b")!.x, 1);
  assert.equal(units.step(1500), false);
});

test("instances sit at the unit position plus the part offset", () => {
  const units = layer();
  const parts = formation("#fff", false);
  units.sync([{ key: "a", at: at(5, 7), parts }], 0);
  const meshes = units.group.children.filter(
    (m): m is T.InstancedMesh => m instanceof T.InstancedMesh,
  );
  assert.equal(meshes.length, new Set(parts.map((p) => p.geo)).size);
  assert.equal(
    meshes.reduce((sum, m) => sum + m.count, 0),
    parts.length,
  );
  const matrix = new T.Matrix4();
  const placed = new Set<string>();
  for (let i = 0; i < parts.length; i++) {
    const mesh = meshes.find((m) => m.geometry === parts[i].geo)!;
    const index = parts
      .slice(0, i)
      .filter((p) => p.geo === parts[i].geo).length;
    mesh.getMatrixAt(index, matrix);
    const p = new T.Vector3().setFromMatrixPosition(matrix);
    assert.ok(Math.abs(p.x - (5 + parts[i].x)) < 1e-6);
    assert.ok(Math.abs(p.y - parts[i].y) < 1e-6);
    assert.ok(Math.abs(p.z - (7 + parts[i].z)) < 1e-6);
    placed.add(parts[i].geo.uuid);
  }
  assert.ok(placed.size >= 2);
});

test("units that leave are removed and a new look is rebuilt", () => {
  const units = layer();
  units.sync([unit("a", 0), unit("b", 1)], 0);
  assert.equal(units.size, 2);
  assert.equal(units.sync([unit("a", 0)], 1), true);
  assert.equal(units.size, 1);
  const before = units.group.children.length;
  units.sync([{ ...unit("a", 0), parts: formation("#fff", true) }], 2);
  assert.ok(units.group.children.length >= before);
  units.clear();
  assert.equal(units.group.children.length, 0);
});

test("units jump instead of gliding where frames are slow", () => {
  const units = layer();
  units.sync([unit("a", 0, { glide: true })], 0);
  units.glide = false;
  units.sync([unit("a", 5, { glide: true })], 1000);
  assert.equal(units.current("a")!.x, 5);
  units.glide = true;
  units.sync([unit("a", 9, { glide: true })], 2000);
  assert.equal(units.current("a")!.x, 5);
  assert.equal(units.settle(), true);
  assert.equal(units.current("a")!.x, 9);
});
