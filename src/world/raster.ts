import type { RecipeDef } from "../mapdefs/def";
import type { RecipePoint } from "../mapdefs/schema";
import { terrainNoise } from "../maps";
import { cell, sizeScale, STRIDE, Tiles, type Terrain, type World } from "./model";
import { placeSiteResources } from "./site";

type Point = Readonly<{ x: number; z: number }>;
type Segment = Point & { dx: number; dz: number; lengthSquared: number };
type Dimensions = Readonly<{ width: number; height: number }>;

const square = (value: number) => value * value;
const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));
function smooth(value: number) {
  const t = clamp(value, 0, 1);
  return t * t * (3 - 2 * t);
}

function segments(points: Point[], closed = false) {
  const edges: Segment[] = [];
  const count = closed ? points.length : points.length - 1;
  for (let i = 0; i < count; i++) {
    const { x, z } = points[i];
    const next = points[(i + 1) % points.length];
    const dx = next.x - x, dz = next.z - z;
    const lengthSquared = square(dx) + square(dz);
    if (lengthSquared > 0) edges.push({ x, z, dx, dz, lengthSquared });
  }
  return edges;
}

const BUCKET = 32;

/**
 * Distance to a line, exact up to `reach` and clamped there, so each cell only
 * tests the edges near it. A closed outline is signed: positive inside.
 */
function edgeField(edges: Segment[], reach: number, closed: boolean) {
  let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
  for (const { x, z, dx, dz } of edges) {
    minX = Math.min(minX, x, x + dx);
    maxX = Math.max(maxX, x, x + dx);
    minZ = Math.min(minZ, z, z + dz);
    maxZ = Math.max(maxZ, z, z + dz);
  }
  minX -= reach;
  minZ -= reach;
  maxX += reach;
  maxZ += reach;
  const columns = Math.floor((maxX - minX) / BUCKET) + 1;
  const rows = Math.floor((maxZ - minZ) / BUCKET) + 1;
  const near: Segment[][] = Array.from({ length: columns * rows }, () => []);
  // Edges that a horizontal ray in this row of buckets can cross.
  const bands: Segment[][] = Array.from({ length: rows }, () => []);
  const column = (x: number) => clamp(Math.floor((x - minX) / BUCKET), 0, columns - 1);
  const row = (z: number) => clamp(Math.floor((z - minZ) / BUCKET), 0, rows - 1);
  for (const edge of edges) {
    const { x, z, dx, dz } = edge;
    const top = Math.min(z, z + dz), bottom = Math.max(z, z + dz);
    for (let j = row(top); j <= row(bottom); j++) bands[j].push(edge);
    for (let j = row(top - reach); j <= row(bottom + reach); j++)
      for (let i = column(Math.min(x, x + dx) - reach); i <= column(Math.max(x, x + dx) + reach); i++)
        near[j * columns + i].push(edge);
  }
  return (x: number, z: number) => {
    if (x < minX || x > maxX || z < minZ || z > maxZ) return closed ? -reach : reach;
    const j = row(z);
    let nearest = square(reach), inside = false;
    for (const edge of near[j * columns + column(x)]) {
      const px = x - edge.x, pz = z - edge.z;
      const t = clamp((px * edge.dx + pz * edge.dz) / edge.lengthSquared, 0, 1);
      nearest = Math.min(nearest, square(px - edge.dx * t) + square(pz - edge.dz * t));
    }
    if (!closed) return Math.sqrt(nearest);
    for (const edge of bands[j])
      if ((edge.z > z) !== (edge.z + edge.dz > z) && x - edge.x < (edge.dx * (z - edge.z)) / edge.dz)
        inside = !inside;
    return Math.sqrt(nearest) * (inside ? 1 : -1);
  };
}

function reliefSampler(grid: NonNullable<RecipeDef["recipe"]["relief"]>, size: Dimensions) {
  const { width, height, samples } = grid;
  const data = Uint8Array.from(atob(samples), (byte) => byte.charCodeAt(0));
  const scaleX = (width - 1) / (size.width - 1);
  const scaleZ = (height - 1) / (size.height - 1);
  const mix = (a: number, b: number, t: number) => a + (b - a) * t;
  return (x: number, z: number) => {
    const u = Math.min(width - 1, x * scaleX), v = Math.min(height - 1, z * scaleZ);
    const left = Math.min(width - 2, Math.floor(u)), top = Math.min(height - 2, Math.floor(v));
    const at = top * width + left;
    const near = mix(data[at], data[at + 1], u - left);
    const far = mix(data[at + width], data[at + width + 1], u - left);
    return mix(near, far, v - top) / 255;
  };
}

function field(edges: Segment[], x: number, z: number, signed = false) {
  let nearest = Infinity, inside = false;
  for (const edge of edges) {
    const px = x - edge.x, pz = z - edge.z;
    const t = clamp((px * edge.dx + pz * edge.dz) / edge.lengthSquared, 0, 1);
    nearest = Math.min(nearest, square(px - edge.dx * t) + square(pz - edge.dz * t));
    if (signed && (edge.z > z) !== (edge.z + edge.dz > z) && px < (edge.dx * pz) / edge.dz)
      inside = !inside;
  }
  return Math.sqrt(nearest) * (signed && !inside ? -1 : 1);
}

function pointOnLine(edges: Segment[], fraction: number): Point {
  const lengths = edges.map((edge) => Math.sqrt(edge.lengthSquared));
  let remaining = lengths.reduce((sum, length) => sum + length, 0) * fraction;
  for (const [i, edge] of edges.entries()) {
    if (remaining <= lengths[i] || i === edges.length - 1) {
      const t = clamp(remaining / lengths[i], 0, 1);
      return { x: edge.x + edge.dx * t, z: edge.z + edge.dz * t };
    }
    remaining -= lengths[i];
  }
  throw new Error("Map recipe line has no edges.");
}

function clearSite(tiles: Tiles, size: Dimensions, centre: Point, radius: number) {
  const { x, z } = centre;
  const height = tiles.elevation[cell(x, z)];
  for (let j = Math.max(0, z - radius); j <= Math.min(size.height - 1, z + radius); j++)
    for (let i = Math.max(0, x - radius); i <= Math.min(size.width - 1, x + radius); i++) {
      const index = cell(i, j), distance = square(i - x) + square(j - z);
      if (distance >= square(radius) || tiles.depth[index] > 0) continue;
      const blend = smooth(distance / square(radius));
      tiles.elevation[index] = height + (tiles.elevation[index] - height) * blend;
      if (blend < 0.8) tiles.setGround(index, "meadow");
    }
}

export function rasterizeRecipe(
  def: RecipeDef, options: { seed: number; size?: Dimensions },
) {
  const { recipe } = def;
  const { seed, size = def.size } = options;
  const { width, height } = size;
  const maxHeight = Math.floor(0x7fffffff / STRIDE);
  if (!Number.isSafeInteger(width) || width < 3 || width > STRIDE)
    throw new RangeError(`Recipe width ${width} must be an integer from 3 to ${STRIDE}.`);
  if (!Number.isSafeInteger(height) || height < 3 || height > maxHeight)
    throw new RangeError(`Recipe height ${height} must be an integer from 3 to ${maxHeight}.`);

  const shortSide = Math.min(width, height);
  const reliefScale = 1 - recipe.seaLevel;
  const topographyScale = sizeScale({ width });
  const project = ([x, z]: RecipePoint): Point => ({ x: x * (width - 1), z: z * (height - 1) });
  const projectCell = (point: RecipePoint) => {
    const { x, z } = project(point);
    return { x: Math.round(x), z: Math.round(z) };
  };
  const shallows = Math.max(4, shortSide * 0.035);
  const sampleRelief = recipe.relief && reliefSampler(recipe.relief, size);
  const ridges = recipe.ridges.map(({ points, height, width }) => ({
    edges: segments(points.map(project)), height, radius: Math.max(1, width * shortSide),
  }));
  const rivers = recipe.rivers.map(({ points, width, fords }) => {
    const edges = segments(points.map(project));
    const radius = Math.max(0.75, width * shortSide / 2);
    return { edges, radius, distance: edgeField(edges, radius * 3, false), fords: fords.map((at) => pointOnLine(edges, at)) };
  });
  const passes = recipe.passes.map(project);
  const biomes = recipe.zones.flatMap(({ name, points }) => {
    const biome = recipe.biomes.find(({ zone }) => zone === name);
    return biome ? [{ ...biome, edges: segments(points.map(project), true) }] : [];
  });

  const tiles = new Tiles(STRIDE * height);
  const channels = new Uint8Array(tiles.length);
  const beach = new Uint8Array(tiles.length);
  const shoreBand = Math.max(1.4, shortSide * (sampleRelief ? 0.0015 : 0.008));
  // Water depth stops changing at `shallows` and the shore ramp at three shore bands.
  const reach = Math.max(shallows, shoreBand * 3) + 1;
  const outline = ({ points }: { points: RecipePoint[] }) => edgeField(segments(points.map(project), true), reach, true);
  const coast = recipe.land.map(outline);
  const lakes = recipe.lakes.map(outline);
  const passRadius = Math.max(2, shortSide * (sampleRelief ? 0.008 : 0.025));
  const noiseScale = 48 / shortSide;
  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++) {
      const at = cell(x, z);
      let shore = -Infinity;
      for (const distance of coast) shore = Math.max(shore, distance(x, z));
      for (const lake of lakes) shore = Math.min(shore, -lake(x, z));
      if (shore <= 0) {
        tiles.depth[at] = 0.04 + 0.96 * smooth(-shore / shallows);
        continue;
      }

      let ridge = sampleRelief?.(x, z) ?? 0;
      for (const { edges, height, radius } of ridges) {
        const strength = smooth(1 - field(edges, x, z) / radius);
        ridge = Math.max(ridge, height * strength);
      }
      for (const pass of passes) {
        const distance = Math.sqrt(square(x - pass.x) + square(z - pass.z));
        ridge *= 0.12 + 0.88 * smooth(distance / passRadius);
      }
      const u = x * noiseScale, v = z * noiseScale;
      const warpX = terrainNoise(u * 0.4, v * 0.4, seed ^ 87);
      const warpZ = terrainNoise(u * 0.4, v * 0.4, seed ^ 171);
      const detail = terrainNoise(u + 2 * warpX, v + 2 * warpZ, seed ^ 919);
      const aboveSea = sampleRelief
        ? (1 + detail * 3 + ridge * 90) * reliefScale * topographyScale
        : (6 + detail * 13 + ridge * 85) * reliefScale * topographyScale;
      let elevation = aboveSea * smooth(shore / (shoreBand * 3));

      let riverGround: Terrain | undefined;
      for (const river of rivers) {
        const { radius, fords } = river;
        const distance = river.distance(x, z);
        // Surveyed rivers follow their valley floor above sea level.
        if (!sampleRelief) elevation *= 0.12 + 0.88 * smooth((distance - radius) / (radius * 2));
        if (distance > radius) continue;
        channels[at] = 255;
        const crossing = fords.some((p) => square(x - p.x) + square(z - p.z) <= square(radius + 1));
        riverGround = crossing ? "bridge" : (riverGround ?? "river");
      }
      if (riverGround) {
        tiles.setGround(at, riverGround);
        tiles.depth[at] = 0.35;
        if (sampleRelief) tiles.elevation[at] = Math.max(0, elevation - 0.12);
        continue;
      }
      tiles.elevation[at] = elevation;
      tiles.depth[at] = 0;
      tiles.fertility[at] = 0.72 + detail * 0.55;
      beach[at] = Number(shore <= shoreBand);
    }

  const settlements = recipe.sites.map(({ at }) => projectCell(at));
  /**
   * Forest in warped belts that thicken uphill, rock above the treeline, open ground by settlements.
   * Slope is ignored: interpolated relief changes it in straight steps.
   */
  const wildGround = (x: number, z: number, elevation: number, forest: number, treeline: number, forestSeed = seed): Terrain => {
    const rugged = terrainNoise(x / 14, z / 14, seed ^ 29);
    const line = treeline * topographyScale;
    if (elevation + (rugged - 0.5) * 36 > line) return "rock";
    const clearing = 20 + 20 * terrainNoise(x / 24, z / 24, seed ^ 31);
    if (settlements.some((site) => square(site.x - x) + square(site.z - z) < square(clearing))) return "meadow";
    const u = x + 90 * (terrainNoise(x / 90, z / 90, forestSeed ^ 41) - 0.5);
    const v = z + 90 * (terrainNoise(x / 90, z / 90, forestSeed ^ 43) - 0.5);
    // The authored macro layout stays stable across room seeds. The room seed varies
    // the smaller forest edges and rugged patches without fragmenting the broad belts.
    const broad = terrainNoise(u / 88, v / 88, forestSeed ^ 47);
    let medium = terrainNoise(u / 36, v / 36, forestSeed ^ 53);
    let fine = rugged;
    if (forestSeed !== seed) {
      medium = 0.75 * medium + 0.25 * terrainNoise(u / 36, v / 36, seed ^ 53);
      fine = 0.75 * terrainNoise(x / 14, z / 14, forestSeed ^ 29) + 0.25 * rugged;
    }
    const cover = (broad + 0.5 * medium + 0.25 * fine) / 1.75;
    const height = Math.min(1, elevation / (line * 0.6));
    return cover + 0.25 * height > 1 - forest ? "forest" : "meadow";
  };

  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++) {
      const at = cell(x, z);
      if (tiles.depth[at] > 0) continue;
      if (beach[at]) {
        tiles.setGround(at, "beach");
        continue;
      }
      const dx = tiles.elevation[cell(Math.min(width - 1, x + 1), z)] -
        tiles.elevation[cell(Math.max(0, x - 1), z)];
      const dz = tiles.elevation[cell(x, Math.min(height - 1, z + 1))] -
        tiles.elevation[cell(x, Math.max(0, z - 1))];
      const slope = square(dx) + square(dz);
      const biome = biomes.find(({ edges }) => field(edges, x, z, true) >= 0);
      const mix = terrainNoise(x * noiseScale, z * noiseScale, seed ^ 13);
      const rock = biome?.rock ?? 0.05;
      const forest = biome?.forest ?? 0.35;
      const ground = biome?.treeline !== undefined
        ? wildGround(x, z, tiles.elevation[at], forest, biome.treeline, biome.forestSeed)
        : slope > 16 || tiles.elevation[at] > 37 * topographyScale || mix < rock
          ? "rock"
          : mix > 1 - forest ? "forest" : "meadow";
      tiles.setGround(at, ground);
    }

  const objectives = recipe.objectives.map(({ at }, index) => {
    const { x, z } = projectCell(at);
    const target = cell(x, z);
    if (tiles.ground(target) === "river")
      throw new Error(`Map recipe objectives[${index}].at is on water.`);
    return target;
  });
  const capital = objectives[Math.max(0, recipe.objectives.findIndex(({ capital }) => capital))] ?? -1;
  const reserved = new Set(objectives);
  const clearRadius = sampleRelief ? 4 : Math.round(clamp(shortSide / 64, 4, 22));

  const sites = recipe.sites.map(({ at, name }, index) => {
    const point = projectCell(at);
    const { x, z } = point;
    const footprint = [cell(x, z), cell(x + 1, z + 1), cell(x - 1, z), cell(x, z + 1), cell(x + 1, z)];
    if (x < 1 || x >= width - 1 || z >= height - 1 ||
        footprint.some((at) => tiles.depth[at] > 0 || reserved.has(at)))
      throw new Error(`Map recipe sites[${index}].at needs dry, unoccupied ground for its resources.`);
    footprint.forEach((at) => reserved.add(at));
    const river = rivers.some(({ edges, radius }) => field(edges, x, z) <= radius + clearRadius);
    return { at: cell(x, z), name, river, road: false, point };
  });
  for (const { point } of sites) clearSite(tiles, size, point, clearRadius);
  const world: World = {
    width, height, seed, template: def.id, climateType: def.climate, tiles, capital, objectives,
    sites: sites.map(({ point: { x, z }, ...site }) => ({
      ...site, ...placeSiteResources(tiles, x, z, tiles.elevation[site.at]),
    })),
  };
  return { world, channels };
}
