import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { BuildingModels } from "../web/render/three/buildings";

const models = () => new Map([["minka", new T.BoxGeometry()], ["kura", new T.BoxGeometry()]]);
const instances = (parent: T.Object3D) => parent.children as T.InstancedMesh[];

test("without models nothing is placed, so callers draw their own shapes", () => {
  const layer = new BuildingModels();
  assert.equal(layer.ready, false);
  assert.equal(layer.place("minka", new T.Vector3()), false);
  const parent = new T.Group();
  layer.flush(parent);
  assert.equal(parent.children.length, 0);
});

test("each kind of building becomes one instanced mesh at the places it was queued", () => {
  const layer = new BuildingModels(), parent = new T.Group();
  layer.use(models());
  assert.ok(layer.ready && layer.has("kura") && !layer.has("pagoda"));
  assert.ok(layer.place("minka", new T.Vector3(1, 2, 3)));
  assert.ok(layer.place("minka", new T.Vector3(4, 0, 6), Math.PI / 2, 0.95));
  assert.ok(layer.place("kura", new T.Vector3(7, 0, 8), 0, 1, 1.5));
  assert.equal(layer.place("pagoda", new T.Vector3()), false);
  layer.flush(parent);
  const [minka, kura] = instances(parent);
  assert.equal(minka.count, 2);
  assert.equal(kura.count, 1);
  const matrix = new T.Matrix4();
  minka.getMatrixAt(0, matrix);
  assert.deepEqual(new T.Vector3().setFromMatrixPosition(matrix).toArray(), [1, 2, 3]);
  minka.getMatrixAt(1, matrix);
  // Turned a quarter turn, the front (+z) faces +x.
  const front = new T.Vector3(0, 0, 1).applyMatrix4(new T.Matrix4().extractRotation(matrix));
  assert.ok(Math.abs(front.x - 1) < 1e-6 && Math.abs(front.z) < 1e-6);
  kura.getMatrixAt(0, matrix);
  assert.ok(Math.abs(new T.Vector3().setFromMatrixScale(matrix).y - 1.5) < 1e-9, "drawn larger than the model file");
  assert.ok(minka.castShadow);
  assert.ok(minka.material instanceof T.MeshStandardMaterial && minka.material.vertexColors);
});

test("a flush empties the queue, and switching models drops what was waiting", () => {
  const layer = new BuildingModels(), parent = new T.Group();
  layer.use(models());
  layer.place("kura", new T.Vector3());
  layer.flush(parent);
  layer.flush(parent);
  assert.equal(parent.children.length, 1);
  layer.place("kura", new T.Vector3());
  layer.use(new Map());
  assert.equal(layer.ready, false);
  layer.flush(parent);
  assert.equal(parent.children.length, 1);
});
