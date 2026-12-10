import {
  FOUNDING_SITES,
  ISLAND_OBJECTIVES,
  ISLE_CENTERS,
  MAPS,
  terrainNoise,
} from "../maps";
import {
  MAP_SIZES,
  STRIDE,
  cell,
  random,
  type Site,
  type Terrain,
  Tiles,
  type World,
} from "./model";
export function makeWorld(
  seed: number,
  template: string,
  size = MAP_SIZES[0] as number,
): World {
  const rng = random(seed),
    tiles = new Tiles(size * STRIDE);
  const layout = MAPS[template as keyof typeof MAPS] ?? MAPS["River Basin"];
  const mid = Math.floor(size / 2);
  const scaled = (n: number) => Math.round((n * (size - 1)) / 28);
  const crossings = layout.crossings.map(scaled);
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
    for (let x = 0; x < size; x++) {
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
      const index = z * STRIDE + x;
      tiles.setGround(index, ground);
      tiles.elevation[index] = elevation;
      tiles.depth[index] = water ? depth : 0;
      tiles.fertility[index] = 0.74 + rng() * 0.42 + plants * 0.13;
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
    const settlementHeight = tiles.elevation[at];
    for (let dz = -16; dz <= 16; dz++)
      for (let dx = -16; dx <= 16; dx++) {
        const near = cell(x + dx, z + dz);
        const nearGround = tiles.ground(near);
        if (
          nearGround !== undefined &&
          nearGround !== "river" &&
          nearGround !== "bridge"
        ) {
          const distance = Math.hypot(dx, dz);
          if (
            distance >
            12 +
              (terrainNoise((x + dx) * 0.28, (z + dz) * 0.28, seed) - 0.4) * 5
          )
            continue;
          tiles.setGround(near, "meadow");
          const margin = Math.min(1, distance / 13);
          tiles.elevation[near] =
            settlementHeight +
            (tiles.elevation[near] - settlementHeight) * margin * margin;
        }
      }
    tiles.setGround(at, "meadow");
    tiles.setGround(water, "river");
    tiles.elevation[water] = settlementHeight - 0.15;
    tiles.depth[water] = 0.12;
    tiles.setGround(wood, "forest");
    tiles.setGround(stone, "rock");
    tiles.setGround(forage, "field");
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
    if (tiles.ground(p) === "river") tiles.setGround(p, "bridge");
  return {
    width: size,
    height: size,
    seed,
    template,
    climateType: layout.climate,
    tiles,
    sites,
    capital: objectives[0],
    objectives,
  };
}
