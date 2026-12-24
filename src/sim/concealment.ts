import { mapDef } from "../mapdefs";
import { cell, climate, dist, xy } from "../world";
import type { GameState, Party, Realm } from "./state";
import { forestCover } from "./systems/forestry";

/** Guerrilla rules, in cells and game seconds. Starting values, tuned by playtest. */
export const CONCEALMENT = {
  /** Any observer notices a hidden party this close. */
  reach: 2,
  scoutReach: 4,
  towerReach: 6,
  /** Damage multiplier of the first blow from hiding. */
  strike: 1.5,
  /** How long an attack keeps the attacker in plain sight. */
  exposedSeconds: 10,
  /** Forest cover needed per person. */
  peoplePerCell: 5,
} as const;

export const guerrillaOn = (game: GameState) => Boolean(mapDef(game.world.template).rules.guerrilla);

/** Side of the all-forest square that can hold `people`, never under 3 x 3. */
export function coverSide(people: number) {
  let side = 3;
  while (side * side * CONCEALMENT.peoplePerCell < people) side += 2;
  return side;
}

/** Hidden means chosen, covered and not just exposed by an attack. Nobody can see a hidden party from afar. */
export function hidden(game: GameState, a: Party) {
  if (!a.guerrilla || game.time < (a.exposedUntil ?? 0) || !guerrillaOn(game)) return false;
  if (a.kind === "Vessel") return climate(game.world, a.at, game.time) === "Fog";
  const { world } = game, { x, z } = xy(a.at), half = (coverSide(a.people.length) - 1) / 2;
  for (let j = -half; j <= half; j++)
    for (let i = -half; i <= half; i++) {
      const cx = x + i, cz = z + j;
      if (cx < 0 || cz < 0 || cx >= world.width || cz >= world.height) return false;
      if (!forestCover(game, cell(cx, cz))) return false;
    }
  return true;
}

/** Places that can pick out a hidden party, with how close it must be. */
export function spotters(game: GameState, realm: Realm): [number, number][] {
  const found: [number, number][] = [];
  for (const town of game.towns(realm.id)) {
    found.push([game.home(town), CONCEALMENT.reach]);
    for (const work of town.works)
      if (work.kind === "Watchtower" && work.progress === 1) found.push([work.at, CONCEALMENT.towerReach]);
  }
  for (const party of game.parties)
    if (party.owner === realm.id)
      found.push([party.at, party.people.some((v) => v.job === "Scout") ? CONCEALMENT.scoutReach : CONCEALMENT.reach]);
  return found;
}

/** True when `realm`, whose sight sources are `sight`, can make out party `a`. */
export function detects(
  game: GameState,
  realm: Realm,
  a: Party,
  sight: readonly (readonly [number, number])[],
  watchers?: readonly (readonly [number, number])[],
) {
  if (!sight.some(([origin, radius]) => dist(origin, a.at) <= radius)) return false;
  if (!hidden(game, a)) return true;
  return (watchers ?? spotters(game, realm)).some(([origin, radius]) => dist(origin, a.at) <= radius);
}
