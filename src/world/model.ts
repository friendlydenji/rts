export const SIZE = 768;
export const MAP_SIZES = [384, 576, 768] as const;
export const TEMPLATES = [
  "River Basin",
  "Tidal Coast",
  "Frost Valley",
  "Trade Wind Isles",
] as const;
export const MODES = [
  "Hold the Capital",
  "Conquest",
  "Territorial Control",
] as const;
export const SEASON = 15;
export const YEAR = SEASON * 4;
export const DURATION = 80 * 60;
export const MATCH_MINUTES = [80, 160, 180, 200] as const;
export const GENERATION = 20 * YEAR;
export const TRAINING_STEP = 30;
export const TOWN_RADIUS = 5;
export const REGISTER_SIZE = 48;
export const CAPITAL_HOLD = 8 * 60;
export const JOBS = [
  "Idle",
  "Forager",
  "Fisher",
  "Water carrier",
  "Woodcutter",
  "Mason",
  "Farmer",
  "Builder",
  "Blacksmith",
  "Artificer",
  "Shipwright",
  "Herdsman",
  "Infantry",
  "Archer",
  "Cavalry",
  "Gunner",
  "Scout",
  "Diver",
] as const;
export type Job = (typeof JOBS)[number];
export const TROOPS: Job[] = [
  "Infantry",
  "Archer",
  "Cavalry",
  "Gunner",
  "Scout",
  "Diver",
];
export const BUILDINGS = [
  "Housing",
  "Walls",
  "Granary",
  "Barracks",
  "Smithy",
  "Workshop",
  "Boatyard",
  "Stable",
  "Gate",
  "Watchtower",
  "Field depot",
] as const;
export type Building = (typeof BUILDINGS)[number];
export const COST: Record<Building, [number, number]> = {
  Housing: [24, 4],
  Walls: [26, 45],
  Granary: [6, 1],
  Barracks: [8, 2],
  Smithy: [6, 3],
  Workshop: [9, 3],
  Boatyard: [8, 1],
  Stable: [7, 1],
  Gate: [8, 3],
  Watchtower: [5, 2],
  "Field depot": [6, 1],
};
export const GOODS = [
  "food",
  "water",
  "wood",
  "stone",
  "seeds",
  "rye",
  "arms",
  "guns",
  "carts",
  "boats",
  "horses",
  "sheep",
] as const;
export type Good = (typeof GOODS)[number];
export type Stock = Record<Good, number>;
export const emptyStock = (): Stock => ({
  food: 0,
  water: 0,
  wood: 0,
  stone: 0,
  seeds: 0,
  rye: 0,
  arms: 0,
  guns: 0,
  carts: 0,
  boats: 0,
  horses: 0,
  sheep: 0,
});
export function random(seed: number) {
  let n = seed >>> 0;
  return () => {
    n = (Math.imul(1664525, n) + 1013904223) >>> 0;
    return n / 4294967296;
  };
}
export const cell = (x: number, z: number) => z * SIZE + x;
export const xy = (p: number) => ({ x: p % SIZE, z: Math.floor(p / SIZE) });
export function dist(a: number, b: number) {
  const p = xy(a),
    q = xy(b);
  return Math.abs(p.x - q.x) + Math.abs(p.z - q.z);
}
export function neighbors(p: number) {
  const { x, z } = xy(p);
  return [
    x > 0 ? p - 1 : -1,
    x < SIZE - 1 ? p + 1 : -1,
    z > 0 ? p - SIZE : -1,
    z < SIZE - 1 ? p + SIZE : -1,
  ].filter((i) => i >= 0);
}
export type Terrain =
  | "meadow"
  | "forest"
  | "rock"
  | "river"
  | "bridge"
  | "field"
  | "beach";
export interface Tile {
  ground: Terrain;
  fertility: number;
  elevation: number;
  depth: number;
}
export interface Site {
  at: number;
  name: string;
  river: boolean;
  road: boolean;
  water: number;
  wood: number;
  stone: number;
  forage: number;
}
export interface World {
  size: number;
  seed: number;
  template: string;
  climateType: "Temperate" | "Tropical";
  tiles: Tile[];
  sites: Site[];
  objectives: number[];
  capital: number;
}
export function policy(site: Pick<Site, "river" | "road">, start: number) {
  return {
    interval: 60,
    chance: 0.36 + (site.river ? 0.07 : 0) + (site.road ? 0.07 : 0),
    pair: 0.16,
    annualCap: Math.max(1, Math.ceil(start * 0.12)),
    special: 0.055,
  };
}
