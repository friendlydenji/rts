import * as T from "three";
import type { Part, ShapeKind } from "../../core/looks";

export const paint = (color: T.ColorRepresentation) =>
  new T.MeshStandardMaterial({ color, roughness: 0.92, flatShading: true });

export function partGeometries() {
  return {
    box: new T.BoxGeometry(1, 1, 1),
    sphere: new T.IcosahedronGeometry(1, 1),
    cone: new T.ConeGeometry(1, 1, 7),
    trunk: new T.CylinderGeometry(0.75, 1, 1, 7),
    wheel: new T.CylinderGeometry(1, 1, 1, 10),
  };
}

const geometry = partGeometries();
export const { box, sphere, cone, trunk } = geometry;
export const geometryFor = (shape: ShapeKind) => geometry[shape];

const matrix = new T.Object3D();
/** The matrix that places a part, with the model origin at `at`. */
export function partMatrix(p: Part, at?: T.Vector3, out = new T.Matrix4()) {
  matrix.position.set(
    p.x + (at?.x ?? 0),
    p.y + (at?.y ?? 0),
    p.z + (at?.z ?? 0),
  );
  matrix.rotation.set(p.rx ?? 0, p.ry ?? 0, p.rz ?? 0);
  matrix.scale.set(p.sx, p.sy, p.sz);
  matrix.updateMatrix();
  return out.copy(matrix.matrix);
}
