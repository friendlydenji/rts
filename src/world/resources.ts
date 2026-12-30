import { cliff, inside, land } from "../settlement";
import { cell, dist, neighbors, random, xy, type Good, type Job, type World } from "./model";

export type ResourceKind = "wood" | "forage" | "fish" | "water" | "stone";

export type ResourceNode = Readonly<{
  id: string;
  kind: ResourceKind;
  at: number;
  access: number;
  capacity: number;
}>;

export const RESOURCE_JOB: Record<ResourceKind, Job> = {
  wood: "Woodcutter",
  forage: "Forager",
  fish: "Fisher",
  water: "Water carrier",
  stone: "Mason",
};

export const RESOURCE_GOOD: Record<ResourceKind, Good> = {
  wood: "wood",
  forage: "food",
  fish: "food",
  water: "water",
  stone: "stone",
};

export const RESOURCE_LABEL: Record<ResourceKind, string> = {
  wood: "Wood",
  forage: "Wild food",
  fish: "Fish",
  water: "Fresh water",
  stone: "Stone",
};

const PATCH = 8;
export const STONE_SPACING = 32;
export const STONE_REGION = 64;
export const STONE_PER_REGION = 2;
const renewables = ["wood", "forage", "water", "fish"] as const;
type Renewable = (typeof renewables)[number];

export function makeResource(kind: ResourceKind, at: number, access: number, capacity: number): ResourceNode {
  return { id: kind + ":" + at, kind, at, access, capacity };
}

function shore(world: World, at: number) {
  return neighbors(at).find(next => land(world, next) && world.tiles.depth[next] === 0);
}

function patch(world: World, bx: number, bz: number) {
  const rng = random(world.seed ^ Math.imul(bx + 1, 73856093) ^ Math.imul(bz + 1, 19349663));
  const x0 = bx * PATCH;
  const z0 = bz * PATCH;
  const picks: Record<Renewable, number[]> = { wood: [], forage: [], fish: [], water: [] };
  const access = new Map<number, number>();
  const centerX = x0 + Math.floor(rng() * PATCH);
  const centerZ = z0 + Math.floor(rng() * PATCH);
  for (let z = z0; z < Math.min(z0 + PATCH, world.height); z++)
    for (let x = x0; x < Math.min(x0 + PATCH, world.width); x++) {
      const at = cell(x, z);
      const kind = world.tiles.ground(at);
      if (kind === "forest") picks.wood.push(at);
      const wet = world.tiles.depth[at] > 0;
      if (!wet && (kind === "meadow" || kind === "field")) picks.forage.push(at);
      if ((kind === "river" || wet) && kind !== "bridge") {
        const bank = shore(world, at);
        if (bank === undefined) continue;
        access.set(at, bank);
        picks.fish.push(at);
        // Rasterized river channels use a fixed depth. Legacy founding pools are shallower.
        if (kind === "river" && (Math.abs(world.tiles.depth[at] - 0.35) < 1e-6 || world.sites.some(site => site.water === at)))
          picks.water.push(at);
      }
    }
  const nodes: ResourceNode[] = [];
  for (const kind of renewables) {
    const candidates = picks[kind];
    if (!candidates.length) continue;
    const aim = cell(centerX, centerZ);
    candidates.sort((a, b) => dist(a, aim) - dist(b, aim) || a - b);
    const at = candidates.find((point) => nodes.every((node) => node.at !== point));
    if (at === undefined) continue;
    const capacity = kind === "water" ? 32 + candidates.length * 2 : 16 + candidates.length;
    nodes.push(makeResource(kind, at, access.get(at) ?? at, capacity));
  }
  return nodes;
}

const patches = new WeakMap<World, Map<string, ResourceNode[]>>();
function cachedPatch(world: World, bx: number, bz: number) {
  let cache = patches.get(world);
  if (!cache) {
    cache = new Map();
    patches.set(world, cache);
  }
  const key = bx + ":" + bz;
  let nodes = cache.get(key);
  if (!nodes) {
    nodes = patch(world, bx, bz);
    cache.set(key, nodes);
  }
  return nodes;
}

export function renewableById(world: World, id: string) {
  const at = Number(id.slice(id.indexOf(":") + 1));
  if (!inside(world, at)) return undefined;
  const { x, z } = xy(at);
  return cachedPatch(world, Math.floor(x / PATCH), Math.floor(z / PATCH)).find((node) => node.id === id);
}

export function renewablesNear(world: World, origin: number, radius: number) {
  const { x, z } = xy(origin);
  const nodes: ResourceNode[] = [];
  for (let bz = Math.max(0, Math.floor((z - radius) / PATCH)); bz <= Math.floor(Math.min(z + radius, world.height - 1) / PATCH); bz++)
    for (let bx = Math.max(0, Math.floor((x - radius) / PATCH)); bx <= Math.floor(Math.min(x + radius, world.width - 1) / PATCH); bx++)
      for (const node of cachedPatch(world, bx, bz))
        if (dist(origin, node.at) <= radius) nodes.push(node);
  return nodes;
}

const deposits = new WeakMap<World, ResourceNode[]>();
export function possibleDeposits(world: World): readonly ResourceNode[] {
  const known = deposits.get(world);
  if (known) return known;
  const rng = random(world.seed ^ 0x18cc7127);
  const candidates: ResourceNode[] = [];
  const used = new Set(world.sites.map((site) => site.at));
  for (let z = 0; z < world.height; z += STONE_REGION) {
    for (let x = 0; x < world.width; x += STONE_REGION) {
      const width = Math.min(world.width - x, STONE_REGION);
      const height = Math.min(world.height - z, STONE_REGION);
      let count = 0;
      for (let i = 0; i < 192 && count < 24; i++) {
        const at = cell(x + Math.floor(rng() * width), z + Math.floor(rng() * height));
        if (used.has(at) || world.tiles.depth[at] > 0) continue;
        const ground = world.tiles.ground(at);
        // Exposed boulders make isolated lowlands eligible without turning
        // ordinary meadow into rocky terrain or making stone commonplace.
        if (ground !== "rock" && (ground !== "meadow" || rng() >= 0.022)) continue;
        const access = cliff(world, at) ? shore(world, at) : at;
        if (access === undefined) continue;
        used.add(at);
        candidates.push(makeResource("stone", at, access, 18 + Math.floor(rng() * 23)));
        count++;
      }
    }
  }
  for (let i = candidates.length - 1; i > 0; i--) {
    const other = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[other]] = [candidates[other], candidates[i]];
  }
  deposits.set(world, candidates);
  return candidates;
}
