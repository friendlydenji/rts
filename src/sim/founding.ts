import { mapDef } from "../mapdefs";
import { FOUNDING_COST, land } from "../settlement";
import { cell, dist, xy, type World } from "../world";
import { need, type GameState, type Realm } from "./state";
import { forestDensity } from "./systems/forestry";
import { occupiedCells } from "./systems/territory";

/** Rules for placing a fortress anywhere. Distances are in cells. Starting values, tuned by playtest. */
export const FREE = {
  /** Fortresses of different lords keep this far apart at the start. */
  spacing: 150,
  /** Radius of the ground a fortress builds on. */
  build: 12,
  /** Share of that ground that must be open land. */
  open: 0.7,
  water: 40,
  wood: 40,
  stone: 60,
  forage: 40,
  /** What a further fortress needs from the first: people, and the cost to found it. */
  people: 40,
  cost: { wood: 120, stone: 60 },
} as const;

export const freeStart = (game: GameState) => Boolean(mapDef(game.world.template).rules.freeStart);
export const foundingCost = (game: GameState): { wood: number; stone: number } =>
  freeStart(game) ? FREE.cost : FOUNDING_COST;

/** Has a lord put a fortress on the map, at a landmark or anywhere? */
export const placed = (game: GameState, p: Realm) => p.anchor !== undefined || Boolean(game.world.sites[p.site]);

/** The nearest cell of `ground` within `reach` of `at`, searching outward in rings. */
function nearest(world: World, at: number, ground: string, reach: number) {
  const point = xy(at);
  for (let d = 1; d <= reach; d++)
    for (let dz = -d; dz <= d; dz++) {
      const span = d - Math.abs(dz);
      for (const dx of span ? [-span, span] : [0]) {
        const x = point.x + dx, z = point.z + dz;
        if (x < 0 || x >= world.width || z < 0 || z >= world.height) continue;
        const v = cell(x, z);
        if (world.tiles.ground(v) === ground && land(world, v) === (ground !== "river")) return v;
      }
    }
  return undefined;
}

/** Where a town at `at` gets its water, wood, stone and food. A missing one is undefined. */
export function surroundings(world: World, at: number, free: boolean) {
  const reach = free ? FREE : { water: 30, wood: 30, stone: 30, forage: 30 };
  return {
    water: nearest(world, at, "river", reach.water),
    wood: nearest(world, at, "forest", reach.wood),
    stone: nearest(world, at, "rock", reach.stone),
    forage: nearest(world, at, free ? "meadow" : "field", reach.forage),
  };
}

export function resourcesAt(at: number, name: string, found: ReturnType<typeof surroundings>) {
  return {
    at,
    name,
    river: found.water !== undefined,
    road: false,
    water: found.water ?? at,
    wood: found.wood ?? at,
    stone: found.stone ?? at,
    forage: found.forage ?? at,
  };
}

/** A name for a fortress the lord has not named: the nearest landmark and "Hold". */
export function holdName(world: World, at: number) {
  const near = world.sites.reduce((best, site) => (dist(site.at, at) < dist(best.at, at) ? site : best), world.sites[0]);
  return (near?.name ?? "Free") + " Hold";
}

/** Throws the reason a lord cannot start a fortress at `at`; otherwise what is found around it. */
export function judge(game: GameState, at: number, self?: Realm) {
  const { world } = game, point = xy(at);
  need(land(world, at) && !occupiedCells(game).has(at), "Choose open ground for your fortress.");
  let open = 0, total = 0;
  for (let dz = -FREE.build; dz <= FREE.build; dz++)
    for (let dx = -FREE.build; dx <= FREE.build; dx++) {
      if (dx * dx + dz * dz > FREE.build * FREE.build) continue;
      total++;
      const x = point.x + dx, z = point.z + dz;
      if (x >= 0 && x < world.width && z >= 0 && z < world.height && land(world, cell(x, z))) open++;
    }
  need(open >= FREE.open * total, "Too much water or rock around this place to build a fortress.");
  for (const q of game.players.values())
    if (q !== self && placed(game, q))
      need(dist(game.home(q), at) >= FREE.spacing, `Keep ${FREE.spacing} cells from other fortresses.`);
  const found = surroundings(world, at, true);
  need(found.water !== undefined, `No water within ${FREE.water} cells.`);
  need(found.wood !== undefined, `No forest within ${FREE.wood} cells.`);
  return found;
}

/** The ground under a new fortress is cleared of forest, so it is open from the first day. */
export function clearBuildArea(game: GameState, at: number) {
  const point = xy(at), { world } = game;
  let changed = false;
  for (let dz = -FREE.build; dz <= FREE.build; dz++)
    for (let dx = -FREE.build; dx <= FREE.build; dx++) {
      const x = point.x + dx, z = point.z + dz;
      if (dx * dx + dz * dz > FREE.build * FREE.build || x < 0 || x >= world.width || z < 0 || z >= world.height) continue;
      const v = cell(x, z);
      if (forestDensity(game, v) > 0) {
        game.forest.set(v, 0);
        changed = true;
      }
    }
  if (changed) game.forestVersion++;
}
