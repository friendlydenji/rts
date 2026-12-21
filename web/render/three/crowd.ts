import * as T from "three";
import type { Figure } from "../../core/formation";
import { makeActor, type Actor } from "./actors";
import type { Artwork } from "./artwork";
import { buildCart, buildHorse, type Mount } from "./mounts";

/** Tiles per model unit: a knight stands about 0.8 of a tile tall. */
export const FIGURE_SCALE = 0.4;

/** Where a seated knight's hips sit relative to the saddle. */
const RIDER_Y = -0.72;
const RIDER_Z = 0.4;

export type Crowd = {
  root: T.Group;
  /** Advance by `dt` seconds at `speed` tiles per second. True while the figures still move. */
  update(dt: number, speed: number, moving: boolean, concealed?: boolean): boolean;
  dispose(): void;
};

export function buildCrowd(
  figures: readonly Figure[],
  artwork: Artwork,
  drawFallback: (parent: T.Group) => void,
  tint?: number,
  realmColor?: string,
): Crowd {
  const root = new T.Group(),
    actors: Actor[] = [],
    mounts: Mount[] = [];
  root.scale.setScalar(FIGURE_SCALE);
  figures.forEach((figure, i) => {
    const spot = new T.Group(),
      offset = (i * 0.37) % 1;
    spot.position.set(figure.x, 0, figure.z);
    root.add(spot);
    if (figure.role === "cart") {
      const cart = buildCart(i, figure.load);
      spot.add(cart.root);
      mounts.push(cart);
      return;
    }
    const seated = figure.role === "rider";
    const binding = artwork.actor(figure.role, i);
    const actor = binding && makeActor(binding.model, { ...binding, seated, tint, realmColor, offset });
    const person = actor?.root ?? new T.Group();
    if (actor) actors.push(actor);
    else drawFallback(person);
    if (seated) {
      const horse = buildHorse(i);
      person.position.set(0, horse.seat + RIDER_Y, RIDER_Z);
      horse.root.add(person);
      spot.add(horse.root);
      mounts.push(horse);
    } else spot.add(person);
  });
  let rest = 0.5;
  return {
    root,
    update(dt, speed, moving, concealed) {
      let active = false;
      for (const actor of actors) active = actor.update(dt, moving, speed, false, concealed) || active;
      if (moving) rest = 0.5;
      else rest -= dt;
      if (moving || rest > 0) {
        for (const mount of mounts) mount.step(dt, speed, moving);
        active = true;
      }
      return active;
    },
    dispose() {
      for (const actor of actors) actor.dispose();
    },
  };
}
