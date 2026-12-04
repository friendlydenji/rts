import {
  MAPS,
  FOUNDING_SITES,
  ISLE_CENTERS,
  ISLAND_OBJECTIVES,
  terrainNoise,
} from "./maps";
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
export function makeWorld(
  seed: number,
  template: string,
  size = MAP_SIZES[0] as number,
): World {
  const rng = random(seed),
    tiles: Tile[] = [];
  const layout = MAPS[template as keyof typeof MAPS] ?? MAPS["River Basin"];
  const mid = Math.floor(size / 2);
  const scaled = (n: number) => Math.round((n * (size - 1)) / 28);
  const crossings = layout.crossings.map(scaled);
  const padding: Tile = {
    ground: "river",
    fertility: 0,
    elevation: 0,
    depth: 1,
  };
  const scale = size / 384;
  const noise = (x: number, z: number, frequency: number, salt: number) =>
    terrainNoise((x * frequency) / scale, (z * frequency) / scale, seed ^ salt);
  const bend = (z: number) =>
    Math.round(
      layout.amplitude * (size / 40) * Math.sin(z / (size / 8) + (seed % 13)),
    );
  const oceanEdge = (z: number) =>
    size -
    scale *
      (42 +
        26 * noise(size, z, 0.027, 258) +
        10 * Math.sin((z * 0.07) / scale));
  for (let z = 0; z < size; z++)
    for (let x = 0; x < SIZE; x++) {
      if (x >= size) {
        tiles.push(padding);
        continue;
      }
      const u = (x * 28) / (size - 1),
        v = (z * 28) / (size - 1);
      const relief = noise(x, z, 0.02, 720),
        rough = noise(x, z, 0.053, 116),
        weathering = noise(x, z, 0.14, 147);
      const plants =
        0.64 * noise(x, z, 0.038, 514) + 0.36 * noise(x, z, 0.102, 196);
      const fromRiver = Math.abs(x - mid - bend(z)),
        channel = fromRiver <= layout.riverWidth * 2;
      const coast =
        layout.landform === "Coast"
          ? Math.min(
              oceanEdge(z) - x,
              (size - 36 * scale - z) * 1.3 +
                Math.max(0, mid + bend(z) - x) * 2,
            )
          : Infinity;
      const lake =
        layout.landform === "Basin"
          ? Math.min(
              Math.hypot((u - 8.6) * 1.14, (v - 8.7) * 0.82) - 1.65,
              Math.hypot((u - 20) * 0.9, (v - 20.6) * 1.15) - 1.33,
            ) -
            (rough - 0.5) * 0.9
          : Infinity;
      let island = -1;
      if (layout.landform === "Archipelago") {
        for (const [cx, cz, rx, rz] of ISLE_CENTERS) {
          const edge = 1 - Math.hypot((u - cx) / rx, (v - cz) / rz);
          island = Math.max(island, edge);
        }
        island += (rough - 0.5) * 0.32 + (weathering - 0.5) * 0.09;
      }
      const ocean = layout.landform === "Archipelago" ? island < 0 : coast <= 0;
      const water =
        layout.landform === "Archipelago"
          ? ocean
          : ocean || channel || lake < 0;
      const shore =
        layout.landform === "Archipelago"
          ? island * 22
          : Math.min(
              coast / scale,
              lake * 9,
              fromRiver - layout.riverWidth * 2,
            );
      const hills = 3 + 7 * relief + 3 * rough;
      const valleyRidge = Math.min(
        1,
        Math.max(0, (fromRiver / size - 0.035) * 3.6),
      );
      const foothills =
        layout.landform === "Valley"
          ? valleyRidge * (16 + 62 * Math.pow(0.7 * relief + 0.3 * rough, 1.8))
          : 0;
      const islandPeak =
        layout.landform === "Archipelago"
          ? Math.max(0, island) * (14 + 30 * relief)
          : 0;
      const upland =
        layout.landform === "Coast"
          ? Math.min(1, Math.max(0, shore / 35)) * 0.82
          : 1;
      const valleyFloor =
        layout.landform === "Valley"
          ? Math.min(1, fromRiver / (32 * scale))
          : 0.95;
      const beach =
        !water &&
        (layout.landform === "Archipelago" || layout.landform === "Coast") &&
        shore < 3.6;
      const elevation = water
        ? 0
        : scale *
          Math.max(
            0.1,
            Math.min(1, Math.max(0, shore + 1) / 9) *
              (hills * upland * valleyFloor + foothills + islandPeak),
          );
      const forest =
        !beach &&
        plants > (layout.climate === "Tropical" ? 0.44 : 0.51) &&
        elevation / scale < 39;
      const rock =
        !beach && (elevation / scale > 39 || (rough > 0.7 && plants < 0.48));
      const ground: Terrain = water
        ? channel && !ocean && crossings.includes(z)
          ? "bridge"
          : "river"
        : beach
          ? "beach"
          : rock
            ? "rock"
            : forest
              ? "forest"
              : "meadow";
      const depth = ocean
        ? Math.max(
            0.04,
            Math.min(
              1,
              layout.landform === "Archipelago"
                ? -island * 1.45
                : -coast / (38 * scale),
            ),
          )
        : 0.35;
      tiles.push({
        ground,
        elevation,
        depth: water ? depth : 0,
        fertility: 0.74 + rng() * 0.42 + plants * 0.13,
      });
    }
  const sites: Site[] = FOUNDING_SITES.map(([name, baseX, baseZ]) => {
    let x = scaled(baseX);
    const z = scaled(baseZ);
    x += Math.floor(rng() * 3) - 1;
    const at = cell(x, z);
    const water = cell(x + 1, z + 1),
      wood = cell(x - 1, z),
      stone = cell(x, z + 1),
      forage = cell(x + 1, z);
    const settlementHeight = tiles[at].elevation;
    for (let dz = -16; dz <= 16; dz++)
      for (let dx = -16; dx <= 16; dx++) {
        const tile = tiles[cell(x + dx, z + dz)];
        if (tile && tile.ground !== "river" && tile.ground !== "bridge") {
          const distance = Math.hypot(dx, dz);
          if (
            distance >
            12 +
              (terrainNoise((x + dx) * 0.28, (z + dz) * 0.28, seed) - 0.4) * 5
          )
            continue;
          tile.ground = "meadow";
          const margin = Math.min(1, distance / 13);
          tile.elevation =
            settlementHeight +
            (tile.elevation - settlementHeight) * margin * margin;
        }
      }
    tiles[at].ground = "meadow";
    tiles[water].ground = "river";
    tiles[water].elevation = settlementHeight - 0.15;
    tiles[water].depth = 0.12;
    tiles[wood].ground = "forest";
    tiles[stone].ground = "rock";
    tiles[forage].ground = "field";
    return {
      at,
      name,
      river:
        layout.climate === "Tropical" ||
        Math.abs(x - mid - bend(z)) <= scaled(8),
      road: layout.landform !== "Archipelago" && (baseZ <= 10 || baseZ >= 23),
      water,
      wood,
      stone,
      forage,
    };
  });
  const capitalZ = scaled(14);
  const capital = cell(mid + bend(capitalZ), capitalZ);
  const objectives =
    layout.landform === "Archipelago"
      ? ISLAND_OBJECTIVES.map(([x, z]) => cell(scaled(x), scaled(z)))
      : [
          capital,
          cell(scaled(7), capitalZ),
          cell(scaled(22), capitalZ),
          cell(scaled(10), scaled(3)),
          cell(scaled(18), scaled(25)),
        ];
  for (const p of objectives)
    if (tiles[p].ground === "river") tiles[p].ground = "bridge";
  return {
    size,
    seed,
    template,
    climateType: layout.climate,
    tiles,
    sites,
    capital: objectives[0],
    objectives,
  };
}
export function route(
  w: World,
  from: number,
  to: number,
  sea = false,
  blocked?: (at: number) => boolean,
): number[] | null {
  if (
    !Number.isInteger(to) ||
    to < 0 ||
    to >= w.tiles.length ||
    xy(to).x >= w.size
  )
    return null;
  const ok = (p: number) =>
    !blocked?.(p) &&
    (sea
      ? ["river", "bridge"].includes(w.tiles[p].ground)
      : w.tiles[p].ground !== "river");
  if (!ok(to)) return null;
  const previous = new Int32Array(w.tiles.length);
  const distance = new Uint32Array(w.tiles.length);
  // Manhattan distance is a lower bound on traversable steps.
  type Candidate = { at: number; walked: number; score: number };
  const open: Candidate[] = [];
  const less = (a: Candidate, b: Candidate) =>
    a.score < b.score || (a.score === b.score && a.walked > b.walked);
  const push = (node: Candidate) => {
    let i = open.length;
    open.push(node);
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!less(node, open[parent])) break;
      open[i] = open[parent];
      i = parent;
    }
    open[i] = node;
  };
  const pop = () => {
    const node = open[0],
      last = open.pop()!;
    if (!open.length) return node;
    let i = 0;
    while (2 * i + 1 < open.length) {
      let child = 2 * i + 1;
      if (child + 1 < open.length && less(open[child + 1], open[child]))
        child++;
      if (!less(open[child], last)) break;
      open[i] = open[child];
      i = child;
    }
    open[i] = last;
    return node;
  };
  distance[from] = 1;
  push({ at: from, walked: 1, score: dist(from, to) });
  while (open.length) {
    const node = pop(),
      p = node.at;
    if (node.walked !== distance[p]) continue;
    if (p === to) {
      const path: number[] = [];
      for (let step = p; step !== from; step = previous[step]) path.push(step);
      return path.reverse();
    }
    const walked = node.walked + 1;
    for (const n of neighbors(p)) {
      if (
        n >= w.tiles.length ||
        n % SIZE >= w.size ||
        !ok(n) ||
        (distance[n] && distance[n] <= walked)
      )
        continue;
      previous[n] = p;
      distance[n] = walked;
      push({ at: n, walked, score: walked + dist(n, to) });
    }
  }
  return null;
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
export const WEATHER = [
  "Clear",
  "Rain",
  "Wind",
  "Storm",
  "Snow",
  "Drought",
] as const;
export type Weather = (typeof WEATHER)[number];
export const TEMPERATE_SEASONS = [
  "Spring",
  "Summer",
  "Autumn",
  "Winter",
] as const;
export const TROPICAL_SEASONS = ["Dry season", "Wet season"] as const;
export function seasonAt(world: World, time: number) {
  const names =
    world.climateType === "Tropical" ? TROPICAL_SEASONS : TEMPERATE_SEASONS;
  const length = YEAR / names.length;
  const index = Math.floor(time / length) % names.length;
  return {
    name: names[index],
    length,
    next: (Math.floor(time / length) + 1) * length,
  };
}
export function climate(w: World, p: number, t: number): Weather {
  const { name } = seasonAt(w, t),
    { x, z } = xy(p);
  const region =
    Math.floor(x / (w.size / 4)) + Math.floor(z / (w.size / 4)) * 4;
  let hash =
    w.seed ^
    Math.imul(1 + Math.floor(t / SEASON), 2654435761) ^
    Math.imul(region + 1, 2246822519);
  hash = Math.imul(hash ^ (hash >>> 16), 2246822519);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489917);
  const r = ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
  if (name === "Wet season")
    return r < 0.22 ? "Storm" : r < 0.72 ? "Rain" : r < 0.85 ? "Wind" : "Clear";
  if (name === "Dry season")
    return r < 0.24
      ? "Drought"
      : r < 0.36
        ? "Rain"
        : r < 0.53
          ? "Wind"
          : "Clear";
  if (name === "Winter") {
    const snow = w.template === "Frost Valley" ? 0.82 : 0.43;
    return r < snow
      ? "Snow"
      : r < snow + 0.06
        ? "Rain"
        : r < 0.92
          ? "Wind"
          : "Clear";
  }
  if (name === "Summer")
    return r < 0.19
      ? "Drought"
      : r < 0.3
        ? "Storm"
        : r < 0.48
          ? "Rain"
          : r < 0.6
            ? "Wind"
            : "Clear";
  return r < 0.42 ? "Rain" : r < 0.51 ? "Storm" : r < 0.74 ? "Wind" : "Clear";
}

/** Movement allowances per game second. One game year is sixty seconds. */
export function stepSeconds(
  w: World,
  from: number,
  to: number,
  sea: boolean,
  weather: Weather,
  exhausted = false,
) {
  const ground = w.tiles[to].ground;
  const latitude = xy(to).z - xy(from).z;
  const terrain = sea
    ? 1
    : ground === "rock"
      ? 0.64
      : ground === "forest"
        ? 0.78
        : ground === "bridge"
          ? 0.74
          : 1;
  const conditions = sea
    ? weather === "Storm"
      ? 0.36
      : weather === "Wind"
        ? latitude < 0
          ? 1.2
          : 0.77
        : weather === "Rain"
          ? 0.85
          : weather === "Snow"
            ? 0.8
            : 1
    : weather === "Snow"
      ? 0.59
      : weather === "Storm"
        ? 0.52
        : weather === "Rain"
          ? 0.68
          : 1;
  const speed =
    (sea ? 5.5 : 8.2) *
    (w.size / MAP_SIZES[0]) *
    terrain *
    (sea
      ? 1
      : 1 -
        Math.min(
          0.08,
          Math.max(0, w.tiles[to].elevation - w.tiles[from].elevation) * 0.08,
        )) *
    conditions *
    (exhausted ? 0.6 : 1);
  return 1 / speed;
}
