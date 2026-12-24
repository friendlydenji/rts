import { mapDef } from "../../mapdefs";
import { dist, STRIDE } from "../../world";
import type { GameState, Person, Realm } from "../state";

/** Forest values, in cells and game seconds. Starting values, tuned by playtest. */
export const FOREST = {
  /** A cell at or above this density still hides a party. */
  cover: 0.4,
  /** Woodcutters one cell can feed without thinning. */
  sustains: 3,
  /** Density a single woodcutter's share changes in one second. */
  rate: 1 / 600,
  /** Wood carried home per trip, times the woodcutter's efficiency. As before the forest rules. */
  load: 2,
  /** How far from the town woodcutters look for trees. */
  radius: 48,
  /** How many of the nearest cells a town keeps in view. */
  nearest: 30,
  /** Seconds before a town looks for its nearest trees again. */
  refresh: 30,
} as const;

export const forestryOn = (game: GameState) => Boolean(mapDef(game.world.template).rules.forestry);

/** Terrain says forest; the room's overlay says how much of it is left. Untouched forest is 1. */
export function forestDensity(game: GameState, at: number) {
  return game.world.tiles.ground(at) === "forest" ? (game.forest.get(at) ?? 1) : 0;
}
export const forestCover = (game: GameState, at: number) => forestDensity(game, at) >= FOREST.cover;
export const cleared = (game: GameState, at: number) => game.forest.get(at) === 0;

/** The forest cells nearest a town, nearest first. Cleared cells drop out of use as they fall. */
function grove(game: GameState, p: Realm) {
  const cached = game.groves.get(p.id);
  if (cached && game.time - cached.time < FOREST.refresh) return cached.cells;
  const home = game.home(p), { world } = game;
  const x0 = home % STRIDE, z0 = Math.floor(home / STRIDE), found: [number, number][] = [];
  for (let z = Math.max(0, z0 - FOREST.radius); z <= Math.min(world.height - 1, z0 + FOREST.radius); z++)
    for (let x = Math.max(0, x0 - FOREST.radius); x <= Math.min(world.width - 1, x0 + FOREST.radius); x++) {
      const at = z * STRIDE + x;
      if (forestDensity(game, at) > 0) found.push([dist(home, at), at]);
    }
  found.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cells = found.slice(0, FOREST.nearest).map(([, at]) => at);
  game.groves.set(p.id, { time: game.time, cells });
  return cells;
}

/** The forest cell a woodcutter works: its own while trees remain, else the nearest with room for one more. */
export function cutTarget(game: GameState, p: Realm, v: Person) {
  if (v.cut !== undefined && forestDensity(game, v.cut) > 0) return v.cut;
  const open = grove(game, p).filter((at) => forestDensity(game, at) > 0);
  const target = open.find((at) => (game.cutting.get(at) ?? 0) < FOREST.sustains) ?? open[0];
  v.cut = target;
  if (target !== undefined) game.cutting.set(target, (game.cutting.get(target) ?? 0) + 1);
  return target;
}

/**
 * Once a second: count woodcutters per cell, then thin or regrow. A cell loses density only past
 * `sustains` woodcutters, regrows below it, and stays cleared once it reaches zero.
 */
export function forestry(game: GameState) {
  const counts = new Map<number, number>();
  for (const town of game.towns())
    for (const v of town.people)
      if (v.job === "Woodcutter" && v.cut !== undefined) counts.set(v.cut, (counts.get(v.cut) ?? 0) + 1);
      else v.cut = undefined;
  game.cutting = counts;
  const cells = new Set(counts.keys());
  for (const [at, density] of game.forest) if (density > 0 && density < 1) cells.add(at);
  let changed = false;
  for (const at of cells) {
    const before = forestDensity(game, at);
    if (before <= 0) continue;
    const after = Math.min(1, Math.max(0, before + (FOREST.sustains - (counts.get(at) ?? 0)) * FOREST.rate));
    if (after === before) continue;
    changed = true;
    if (after >= 1) game.forest.delete(at);
    else game.forest.set(at, after < 1e-9 ? 0 : after);
  }
  if (changed) game.forestVersion++;
}
