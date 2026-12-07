export const MAPS = {
  "River Basin": {
    climate: "Temperate",
    landform: "Basin",
    amplitude: 2,
    riverWidth: 1,
    crossings: [5, 14, 23],
  },
  "Frost Valley": {
    climate: "Temperate",
    landform: "Valley",
    amplitude: 1,
    riverWidth: 1,
    crossings: [7, 14, 21],
  },
  "Tidal Coast": {
    climate: "Tropical",
    landform: "Coast",
    amplitude: 2,
    riverWidth: 2,
    crossings: [5, 14, 23],
  },
  "Trade Wind Isles": {
    climate: "Tropical",
    landform: "Archipelago",
    amplitude: 0,
    riverWidth: 0,
    crossings: [],
  },
} as const;
export const FOUNDING_SITES = [
  ["Alder Reach", 6, 4],
  ["Northmere", 21, 4],
  ["Greyhaven", 23, 10],
  ["Eastwatch", 22, 18],
  ["Fox Hollow", 21, 24],
  ["Southbank", 6, 24],
  ["Willow Bend", 5, 18],
  ["Westmarch", 5, 10],
] as const;
export const ISLAND_OBJECTIVES = [
  [14, 14],
  [10.7, 10],
  [18.7, 12],
  [11.1, 21],
  [16.1, 5.9],
] as const;
export const ISLE_CENTERS = [
  ...FOUNDING_SITES.map(
    ([, x, z], i) =>
      [x, z, i % 3 === 0 ? 3.3 : 2.6, i % 2 === 0 ? 2.1 : 2.65] as const,
  ),
  ...ISLAND_OBJECTIVES.map(
    ([x, z], i) => [x, z, i === 0 ? 2.4 : 1.05, i === 0 ? 2 : 1.6] as const,
  ),
  [14, 25, 1.75, 1.15],
  [25.2, 15, 1.18, 1.7],
  [3, 14, 1.1, 1.1],
  [17, 19, 0.95, 1.2],
] as const;

const smooth = (v: number) => v * v * (3 - 2 * v);
export function terrainNoise(x: number, z: number, seed: number) {
  const value = (i: number, j: number) => {
    let h = Math.imul(i, 374761393) ^ Math.imul(j, 668265263) ^ seed;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  const i = Math.floor(x),
    j = Math.floor(z),
    u = smooth(x - i),
    v = smooth(z - j);
  return (
    (1 - v) * ((1 - u) * value(i, j) + u * value(i + 1, j)) +
    v * ((1 - u) * value(i, j + 1) + u * value(i + 1, j + 1))
  );
}
