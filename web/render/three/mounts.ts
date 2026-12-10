import * as T from "three";

import { CART_SCALE, HORSE_SCALE, WHEEL_RADIUS, cartLook, horseLook, type Part } from "../../core/looks";
import { partGeometries } from "./shapes";

const geometry = partGeometries();
const materials = new Map<number, T.MeshStandardMaterial>();
const paint = (color: number) => {
  let m = materials.get(color);
  if (!m) {
    m = new T.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true });
    materials.set(color, m);
  }
  return m;
};
function addParts(parent: T.Object3D, parts: readonly Part<number>[]) {
  for (const part of parts) {
    const mesh = new T.Mesh(geometry[part.shape], paint(part.c));
    mesh.position.set(part.x, part.y, part.z);
    mesh.scale.set(part.sx, part.sy, part.sz);
    mesh.rotation.set(part.rx ?? 0, part.ry ?? 0, part.rz ?? 0);
    mesh.castShadow = true;
    parent.add(mesh);
  }
}

export type Mount = {
  root: T.Group;
  /** Height of the saddle, where a rider's hips go. */
  seat: number;
  /** Move the animals' legs and the wheels along. `speed` is in tiles per second. */
  step(dt: number, speed: number, moving: boolean): void;
};

const STRIDE_MAX = 14;
const FIGURE_SCALE_HINT = 0.4;

function trot(legs: T.Object3D[], body: T.Object3D, phase: number) {
  const swing = Math.sin(phase) * 0.7;
  legs[0].rotation.x = legs[1].rotation.x = swing;
  legs[2].rotation.x = legs[3].rotation.x = -swing;
  body.position.y = Math.abs(Math.sin(phase)) * 0.06;
}

function horseParts(look: ReturnType<typeof horseLook>) {
  const root = new T.Group();
  const body = new T.Group();
  body.scale.setScalar(HORSE_SCALE);
  root.add(body);
  // The saddle was the last mesh in the group, after all four leg groups.
  addParts(body, look.seat ? look.body.slice(0, -1) : look.body);
  const legs = look.legs.map(({ at, parts }) => {
    const leg = new T.Group();
    leg.position.set(...at);
    addParts(leg, parts);
    body.add(leg);
    return leg;
  });
  if (look.seat) addParts(body, look.body.slice(-1));
  return { root, body, legs };
}

/** A saddled horse. */
export function buildHorse(variant: number): Mount {
  const look = horseLook(variant, true);
  const { root, body, legs } = horseParts(look);
  let phase = 0;
  return {
    root,
    seat: look.seat,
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
  const look = cartLook(variant, load);
  const root = new T.Group();
  const inner = new T.Group();
  inner.scale.setScalar(CART_SCALE);
  root.add(inner);
  addParts(inner, look.body);
  const wheels = look.wheels.map(({ at, parts }) => {
    const wheel = new T.Group();
    wheel.position.set(...at);
    addParts(wheel, parts);
    inner.add(wheel);
    return wheel;
  });
  addParts(inner, look.cargo);
  const { root: puller, body, legs } = horseParts(look.puller);
  puller.position.z = look.pullerOffset;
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
        roll += (modelSpeed * dt) / (WHEEL_RADIUS * CART_SCALE);
      } else phase = 0;
      trot(legs, body, phase);
      for (const wheel of wheels) wheel.rotation.x = roll;
    },
  };
}
