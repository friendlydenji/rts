import * as T from "three";

export const box = new T.BoxGeometry(1, 1, 1),
  sphere = new T.IcosahedronGeometry(1, 1),
  cone = new T.ConeGeometry(1, 1, 7),
  trunk = new T.CylinderGeometry(0.75, 1, 1, 7);

export const colors = [
  "#f3c168",
  "#8bc8ef",
  "#f08378",
  "#ba95dd",
  "#b4ce70",
  "#e1a1c1",
  "#66cccc",
  "#d98952",
];

export const paint = (color: T.ColorRepresentation) =>
  new T.MeshStandardMaterial({ color, roughness: 0.92, flatShading: true });

/** One box, sphere or cylinder of a model, placed relative to the model origin. */
export type Part = {
  geo: T.BufferGeometry;
  c: string;
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  rx?: number;
  ry?: number;
  rz?: number;
};
const part = (
  geo: T.BufferGeometry,
  c: string,
  x: number,
  y: number,
  z: number,
  sx: number,
  sy: number,
  sz: number,
  rotation: Pick<Part, "rx" | "ry" | "rz"> = {},
): Part => ({ geo, c, x, y, z, sx, sy, sz, ...rotation });

function figureModel(c: string, k: number): Part[] {
  const parts: Part[] = [];
  for (const side of [-1, 1]) {
    parts.push(
      part(trunk, "#4e493b", side * 0.034, 0.125, 0, 0.029, 0.245, 0.033),
      part(trunk, c, side * 0.085, 0.305, 0, 0.024, 0.169, 0.028, {
        rz: side * 0.1,
      }),
    );
  }
  parts.push(
    part(trunk, c, 0, 0.291, 0, 0.069, 0.193, 0.052),
    part(sphere, "#c99a70", 0, 0.432, 0, 0.042, 0.055, 0.043),
    part(sphere, "#574c3b", 0, 0.466, -0.004, 0.043, 0.027, 0.043),
  );
  return parts.map((p) => ({
    ...p,
    x: p.x * k,
    y: p.y * k,
    z: p.z * k,
    sx: p.sx * k,
    sy: p.sy * k,
    sz: p.sz * k,
  }));
}
/** A banner on a pole, `off` to the side of the origin. */
export function flagParts(c: string, off = 0): Part[] {
  return [
    part(trunk, "#594d3b", off, 0.7, 0, 0.038, 1.4, 0.038),
    part(box, c, 0.17 + off, 1.22, 0, 0.38, 0.25, 0.035),
  ];
}
const vesselHull = part(sphere, "#795936", 0, 0.13, 0, 0.35, 0.18, 0.6);

// Models are shared so that a unit keeps the same array while its look is the
// same, which lets the unit layer tell a move from a change of look.
const models = new Map<string, Part[]>();
function shared(key: string, make: () => Part[]) {
  let model = models.get(key);
  if (!model) models.set(key, (model = make()));
  return model;
}
export const figure = (c: string, scale = 1) =>
  shared(`figure/${c}/${scale}`, () => figureModel(c, scale));
/** A formation: a walker with a banner, standing in a hull when it sails. */
export const formation = (c: string, vessel: boolean) =>
  shared(`formation/${c}/${vessel}`, () => [
    ...(vessel ? [vesselHull] : []),
    ...figureModel(c, 1),
    ...flagParts(c, 0.31),
  ]);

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
