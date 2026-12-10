import * as T from "three";
import type { Figure } from "../../core/formation";
import { Actor } from "./actors";
import { buildCart, buildHorse, type Mount } from "./mounts";

/** Tiles per model unit: a knight stands about 0.8 of a tile tall. */
export const FIGURE_SCALE = 0.4;

const SWORDSMAN = ["1H_Sword", "Rectangle_Shield"];
const RIDER = ["1H_Sword", "Round_Shield"];
const ARCHER = ["1H_Crossbow"];
/** Where a seated knight's hips sit relative to the saddle. */
const RIDER_Y = -0.72;
const RIDER_Z = 0.4;

export type Crowd = {
  root: T.Group;
  /** Advance by `dt` seconds at `speed` tiles per second. True while the figures still move. */
  update(dt: number, speed: number, moving: boolean): boolean;
  dispose(): void;
};

/** Hand a formation's figures to the scene. The models must be loaded first. */
export function buildCrowd(figures: readonly Figure[], tint?: number): Crowd {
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
    } else if (figure.role === "rider") {
      const horse = buildHorse(i),
        rider = new Actor("knight", { carry: RIDER, seated: true, tint, offset });
      rider.root.position.set(0, horse.seat + RIDER_Y, RIDER_Z);
      horse.root.add(rider.root);
      spot.add(horse.root);
      mounts.push(horse);
      actors.push(rider);
    } else {
      const actor =
        figure.role === "archer"
          ? new Actor("rogue", { carry: ARCHER, tint, offset })
          : new Actor("knight", { carry: SWORDSMAN, tint, offset });
      spot.add(actor.root);
      actors.push(actor);
    }
  });
  let rest = 0.5;
  return {
    root,
    update(dt, speed, moving) {
      let active = false;
      for (const actor of actors) active = actor.update(dt, moving, speed) || active;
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
