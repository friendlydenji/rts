import { climate, dist, random, xy } from "../../world";
import {
  possibleDeposits, renewableById, renewablesNear, STONE_PER_REGION,
  STONE_REGION, STONE_SPACING, type ResourceNode,
} from "../../world/resources";
import type { GameState } from "../state";

export type ResourceView = ResourceNode & { remaining: number };
const STONE_DELAY = 90;
const RECOVERY_SHARE = 0.12;
const WATER_SAMPLE = 10;
const renewPerSecond = { wood: 0.095, forage: 0.16, fish: 0.12, water: 0.45, stone: 0 };

type Reserve = { amount: number; updated: number; recovering: boolean };
type Resources = {
  reserves: Map<string, Reserve>;
  growingForests: Set<string>;
  deposits: Map<string, ResourceNode>;
  stoneRegions: Map<string, Set<ResourceNode>>;
  exhausted: Set<string>;
  replacements: { from: number; due: number }[];
  candidates: ResourceNode[];
  replacementCursor: number;
};

const rooms = new WeakMap<GameState, Resources>();

const region = (x: number, z: number) => x + ":" + z;
function stoneAround(state: Resources, at: number, radius: number) {
  const { x, z } = xy(at);
  const nodes: ResourceNode[] = [];
  for (let rz = Math.max(0, Math.floor((z - radius) / STONE_REGION)); rz <= Math.floor((z + radius) / STONE_REGION); rz++)
    for (let rx = Math.max(0, Math.floor((x - radius) / STONE_REGION)); rx <= Math.floor((x + radius) / STONE_REGION); rx++)
      for (const node of state.stoneRegions.get(region(rx, rz)) ?? [])
        if (dist(at, node.at) <= radius) nodes.push(node);
  return nodes;
}

function stoneRegion(state: Resources, at: number) {
  const { x, z } = xy(at);
  const key = region(Math.floor(x / STONE_REGION), Math.floor(z / STONE_REGION));
  let nodes = state.stoneRegions.get(key);
  if (!nodes) {
    nodes = new Set();
    state.stoneRegions.set(key, nodes);
  }
  return nodes;
}

function addDeposit(state: Resources, node: ResourceNode, limit: number) {
  if (state.deposits.has(node.id)) return false;
  if (stoneRegion(state, node.at).size >= limit || stoneAround(state, node.at, STONE_SPACING - 1).length) return false;
  state.deposits.set(node.id, node);
  stoneRegion(state, node.at).add(node);
  return true;
}

function room(game: GameState) {
  let state = rooms.get(game);
  if (state) return state;
  const candidates = [...possibleDeposits(game.world)];
  const rng = random(Math.floor(game.rng() * 0x7fffffff));
  for (let i = candidates.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
  }
  state = {
    reserves: new Map(), growingForests: new Set(), deposits: new Map(), stoneRegions: new Map(),
    exhausted: new Set(), replacements: [], candidates, replacementCursor: 0,
  };
  // Keep room for new deposits outside exhausted regions.
  for (const node of candidates) addDeposit(state, node, 1);
  rooms.set(game, state);
  return state;
}

export function resourceAt(game: GameState, id: string): ResourceNode | undefined {
  return id.startsWith("stone:") ? room(game).deposits.get(id) : renewableById(game.world, id);
}

export function resourcesNear(game: GameState, origin: number, radius: number): ResourceNode[] {
  return [...renewablesNear(game.world, origin, radius), ...stoneAround(room(game), origin, radius)];
}

function updateWater(game: GameState, node: ResourceNode, reserve: Reserve) {
  // Treat the water condition in short samples, including when nobody visits a source.
  const until = Math.floor(game.time / WATER_SAMPLE) * WATER_SAMPLE;
  for (let time = reserve.updated; time < until; time += WATER_SAMPLE) {
    const weather = climate(game.world, node.at, time);
    const rate = weather === "Drought"
      ? -(0.14 + 0.055 * (node.at % 5))
      : renewPerSecond.water * (weather === "Rain" || weather === "Storm" ? 2 : 1);
    reserve.amount = Math.max(0, Math.min(node.capacity, reserve.amount + WATER_SAMPLE * rate));
    if (reserve.amount === 0) reserve.recovering = true;
  }
  reserve.updated = until;
}

function updateReserve(game: GameState, node: ResourceNode, reserve: Reserve) {
  if (node.kind === "water") updateWater(game, node, reserve);
  else {
    reserve.amount = Math.min(node.capacity, reserve.amount + (game.time - reserve.updated) * renewPerSecond[node.kind]);
    reserve.updated = game.time;
  }
  if (reserve.amount >= node.capacity * RECOVERY_SHARE) reserve.recovering = false;
}

function reserveFor(game: GameState, node: ResourceNode) {
  const state = room(game);
  let reserve = state.reserves.get(node.id);
  if (!reserve) {
    // A source can enter the sight of a realm during an already active drought.
    // The lookback exceeds the time required for a full dry or refill cycle.
    const waterStart = Math.floor(Math.max(0, game.time - 1800) / WATER_SAMPLE) * WATER_SAMPLE;
    reserve = { amount: node.capacity, updated: node.kind === "water" ? waterStart : game.time, recovering: false };
    state.reserves.set(node.id, reserve);
  }
  updateReserve(game, node, reserve);
  return reserve;
}

function updateTrees(game: GameState, node: ResourceNode, reserve: Reserve) {
  const ratio = reserve.amount / node.capacity;
  const previous = game.forest.get(node.at) ?? 1;
  const next = Math.round(ratio * 100) / 100;
  if (previous === next) return;
  if (next === 1) game.forest.delete(node.at);
  else game.forest.set(node.at, next);
  game.forestVersion++;
}

export function resourceAmount(game: GameState, node: ResourceNode) {
  const state = room(game);
  if (node.kind === "stone" && state.exhausted.has(node.id)) return 0;
  if (node.kind === "wood" && !state.growingForests.has(node.id) && game.forest.get(node.at) === 0) return 0;
  const reserve = state.reserves.get(node.id);
  if (!reserve && node.kind !== "water") return node.capacity;
  const current = reserveFor(game, node);
  return current.recovering ? 0 : current.amount;
}

export function takeResource(game: GameState, node: ResourceNode, amount: number) {
  const taken = Math.max(0, Math.min(amount, resourceAmount(game, node)));
  if (!taken) return 0;
  const state = room(game);
  const reserve = reserveFor(game, node);
  reserve.amount -= taken;
  if (!reserve.amount) reserve.recovering = true;
  if (node.kind === "wood") {
    state.growingForests.add(node.id);
    updateTrees(game, node, reserve);
  }
  if (node.kind === "stone" && !reserve.amount) {
    state.exhausted.add(node.id);
    stoneRegion(state, node.at).delete(node);
    state.replacements.push({ from: node.at, due: game.time + STONE_DELAY });
  }
  return taken;
}

export function advanceResources(game: GameState) {
  const state = room(game);
  for (const id of state.growingForests) {
    const node = resourceAt(game, id)!;
    const reserve = reserveFor(game, node);
    updateTrees(game, node, reserve);
    if (reserve.amount === node.capacity) {
      state.reserves.delete(id);
      state.growingForests.delete(id);
    }
  }

  const next = state.replacements[0];
  if (!next || next.due > game.time) return;
  state.replacements.shift();
  const candidates = state.candidates;
  for (let i = 0; i < candidates.length; i++) {
    const candidate = candidates[state.replacementCursor];
    state.replacementCursor = (state.replacementCursor + 1) % candidates.length;
    if (dist(next.from, candidate.at) >= STONE_SPACING && addDeposit(state, candidate, STONE_PER_REGION)) return;
  }
  // If no new position can fit today, place this replacement after later depletion.
  if (candidates.length > state.deposits.size)
    state.replacements.push({ ...next, due: game.time + STONE_DELAY });
}

export function resourceViews(
  game: GameState,
  sight: readonly (readonly [at: number, radius: number])[],
  assignedIds: Iterable<string> = [],
): ResourceView[] {
  const selected = new Map<string, ResourceNode>();
  for (const [at, radius] of sight) for (const node of resourcesNear(game, at, radius)) selected.set(node.id, node);
  for (const id of assignedIds) {
    const node = resourceAt(game, id);
    if (node) selected.set(id, node);
  }
  return [...selected.values()].map((node) => ({
    ...node,
    remaining: Math.round(100 * resourceAmount(game, node) / node.capacity) / 100,
  }));
}
