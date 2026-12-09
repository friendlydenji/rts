import * as T from "three";

// The character pack has no horses or carts, so these are built from flat-shaded
// shapes in the same chunky style. Sizes are in model units, like the characters.
const box = new T.BoxGeometry(1, 1, 1),
  ball = new T.IcosahedronGeometry(1, 1),
  disc = new T.CylinderGeometry(1, 1, 1, 10);
const materials = new Map<number, T.MeshStandardMaterial>();
const paint = (color: number) => {
  let m = materials.get(color);
  if (!m) {
    m = new T.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true });
    materials.set(color, m);
  }
  return m;
};
function part(
  parent: T.Object3D,
  geometry: T.BufferGeometry,
  color: number,
  [x, y, z]: [number, number, number],
  [sx, sy, sz]: [number, number, number],
) {
  const mesh = new T.Mesh(geometry, paint(color));
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}

export type Mount = {
  root: T.Group;
  /** Height of the saddle, where a rider's hips go. */
  seat: number;
  /** Move the animals' legs and the wheels along. `speed` is in tiles per second. */
  step(dt: number, speed: number, moving: boolean): void;
};

const COATS = [0x7b5a3c, 0x4a3426, 0xb08a5a, 0xdcd5c6];
const DARK = 0x2b2018;
const STRIDE_MAX = 14;
const HORSE = 1.2;
const CART_SCALE = 0.9;
const FIGURE_SCALE_HINT = 0.4;

function trot(legs: T.Object3D[], body: T.Object3D, phase: number) {
  const swing = Math.sin(phase) * 0.7;
  legs[0].rotation.x = legs[1].rotation.x = swing;
  legs[2].rotation.x = legs[3].rotation.x = -swing;
  body.position.y = Math.abs(Math.sin(phase)) * 0.06;
}

function horseParts(coat: number, saddle: number | undefined) {
  const root = new T.Group(),
    body = new T.Group(),
    legs: T.Group[] = [];
  body.scale.setScalar(HORSE);
  root.add(body);
  part(body, ball, coat, [0, 1.3, 0], [0.42, 0.44, 0.95]);
  part(body, box, coat, [0, 1.78, 0.78], [0.22, 0.7, 0.3]).rotation.x = 0.55;
  part(body, box, coat, [0, 2.1, 1.18], [0.19, 0.22, 0.55]).rotation.x = 0.3;
  part(body, box, DARK, [0, 1.9, 0.64], [0.07, 0.6, 0.12]).rotation.x = 0.55;
  part(body, box, DARK, [0, 1.35, -1], [0.09, 0.65, 0.1]).rotation.x = -0.35;
  for (const [sx, sz] of [[-1, 1], [1, -1], [1, 1], [-1, -1]]) {
    const leg = new T.Group();
    leg.position.set(sx * 0.22, 1, sz * 0.55);
    part(leg, box, coat, [0, -0.5, 0], [0.15, 1, 0.15]);
    part(leg, box, DARK, [0, -1, 0], [0.17, 0.12, 0.2]);
    body.add(leg);
    legs.push(leg);
  }
  if (saddle !== undefined)
    part(body, box, saddle, [0, 1.74, -0.05], [0.5, 0.08, 0.6]);
  return { root, body, legs };
}

/** A saddled horse. */
export function buildHorse(variant: number): Mount {
  const { root, body, legs } = horseParts(COATS[variant % COATS.length], 0x7a2f2a);
  let phase = 0;
  return {
    root,
    seat: 1.74 * HORSE,
    step(dt, speed, moving) {
      if (moving)
        phase += Math.min(STRIDE_MAX, (speed / FIGURE_SCALE_HINT) * dt * 2.9);
      else phase = 0;
      trot(legs, body, phase);
    },
  };
}

/** A cart pulled by a horse. `load` is 0 to 1. */
export function buildCart(variant: number, load: number): Mount {
  const root = new T.Group(),
    inner = new T.Group(),
    wheels: T.Group[] = [];
  inner.scale.setScalar(CART_SCALE);
  root.add(inner);
  const wood = 0x6b4a2b;
  part(inner, box, 0x7a5a36, [0, 1.1, 0], [1.6, 0.12, 2.6]);
  for (const x of [-0.8, 0.8]) part(inner, box, wood, [x, 1.4, 0], [0.08, 0.55, 2.6]);
  part(inner, box, wood, [0, 1.4, -1.3], [1.6, 0.55, 0.08]);
  part(inner, box, wood, [0, 0.95, 1.9], [0.1, 0.1, 1.8]);
  for (const x of [-0.95, 0.95]) {
    const wheel = new T.Group();
    wheel.position.set(x, 0.55, -0.2);
    part(wheel, disc, 0x4a3320, [0, 0, 0], [0.55, 0.1, 0.55]).rotation.z = Math.PI / 2;
    part(wheel, box, 0x7a5a36, [0, 0, 0], [0.08, 1, 0.08]);
    part(wheel, box, 0x7a5a36, [0, 0, 0], [0.08, 0.08, 1]);
    inner.add(wheel);
    wheels.push(wheel);
  }
  const sacks = Math.ceil(load * 6);
  for (let i = 0; i < sacks; i++)
    part(inner, ball, 0xd9c9a2, [i % 2 ? 0.35 : -0.35, 1.45, -1 + (i >> 1) * 0.55], [0.3, 0.26, 0.3]);
  if (load > 0.5) part(inner, box, 0x8f6c3b, [0.3, 1.5, 1.0], [0.6, 0.5, 0.6]);
  if (load > 0.8) part(inner, ball, 0xcbbd9c, [-0.1, 1.75, 0.4], [0.7, 0.45, 0.55]);
  const { root: puller, body, legs } = horseParts(COATS[variant % COATS.length], undefined);
  puller.position.z = 3.3;
  inner.add(puller);
  let phase = 0,
    roll = 0;
  return {
    root,
    seat: 0,
    step(dt, speed, moving) {
      const modelSpeed = speed / FIGURE_SCALE_HINT;
      if (moving) {
        phase += Math.min(STRIDE_MAX, modelSpeed * dt * 2.9 * 0.7);
        roll += (modelSpeed * dt) / (0.55 * CART_SCALE);
      } else phase = 0;
      trot(legs, body, phase);
      for (const wheel of wheels) wheel.rotation.x = roll;
    },
  };
}
