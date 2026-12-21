export type RecipePoint = readonly [number, number];
type Shape = { points: RecipePoint[] };
type NamedPoint = { name: string; at: RecipePoint };

export interface Recipe {
  version: 1;
  id: string;
  name: string;
  notes?: string;
  aspect: RecipePoint;
  seaLevel: number;
  land: Shape[];
  relief?: { width: number; height: number; samples: string };
  ridges: (Shape & { height: number; width: number })[];
  rivers: (Shape & { width: number; fords: number[] })[];
  lakes: Shape[];
  passes: RecipePoint[];
  // With a treeline, rock starts there and forest covers the slopes below it.
  biomes: { zone: string; forest: number; rock: number; treeline?: number; forestSeed?: number }[];
  zones: (Shape & { name: string })[];
  sites: NamedPoint[];
  objectives: (NamedPoint & { capital: boolean })[];
}

function invalid(path: string, reason: string): never {
  throw new Error(`Invalid map recipe ${path}: ${reason}.`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function record(value: unknown, path: string, keys: readonly string[]) {
  if (!isRecord(value)) invalid(path, "expected an object");
  for (const key of Object.keys(value))
    if (!keys.includes(key)) invalid(`${path}.${key}`, "unknown field");
  return value;
}

function text(value: unknown, path: string) {
  if (typeof value !== "string" || !value.trim()) invalid(path, "expected non-empty text");
  return value;
}

function unit(value: unknown, path: string) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0 || value > 1)
    invalid(path, "expected a number from 0 to 1");
  return value;
}

function positiveUnit(value: unknown, path: string) {
  const width = unit(value, path);
  if (width === 0) invalid(path, "must be greater than zero");
  return width;
}

function positiveInteger(value: unknown, path: string) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
    invalid(path, "expected a positive integer");
  return value;
}

function list<T>(
  value: unknown, path: string, item: (value: unknown, path: string) => T, minimum = 0,
) {
  if (!Array.isArray(value) || value.length < minimum)
    invalid(path, minimum ? `expected at least ${minimum} items` : "expected an array");
  return value.map((entry: unknown, i) => item(entry, `${path}[${i}]`));
}

function pair(value: unknown, path: string, member = unit): RecipePoint {
  if (!Array.isArray(value) || value.length !== 2) invalid(path, "expected a pair");
  return [member(value[0], `${path}[0]`), member(value[1], `${path}[1]`)];
}

function polygon(value: unknown, path: string) {
  const points = list(value, path, pair, 3);
  let area = 0;
  for (const [i, [x, z]] of points.entries()) {
    const [nextX, nextZ] = points[(i + 1) % points.length];
    area += x * nextZ - z * nextX;
  }
  if (area === 0) invalid(path, "expected a polygon with nonzero area");
  return points;
}

function line(value: unknown, path: string) {
  const points = list(value, path, pair, 2);
  if (points.every(([x, z]) => x === points[0][0] && z === points[0][1]))
    invalid(path, "expected a line with nonzero length");
  return points;
}

const shape = (value: unknown, path: string): Shape => ({
  points: polygon(record(value, path, ["points"]).points, `${path}.points`),
});

function namedPoint(value: Record<string, unknown>, path: string): NamedPoint {
  return { name: text(value.name, `${path}.name`), at: pair(value.at, `${path}.at`) };
}

function parseRelief(input: unknown) {
  const path = "recipe.relief";
  const value = record(input, path, ["width", "height", "samples"]);
  const width = positiveInteger(value.width, path + ".width");
  const height = positiveInteger(value.height, path + ".height");
  const samples = text(value.samples, path + ".samples");
  if (width < 2 || height < 2 || width * height > 1_000_000)
    invalid(path, "expected between 2×2 and one million samples");
  const padding = (3 - width * height % 3) % 3;
  if (samples.length !== Math.ceil(width * height / 3) * 4 ||
      !/^[A-Za-z0-9+/]+={0,2}$/.test(samples) ||
      samples.length - samples.replace(/=+$/, "").length !== padding)
    invalid(path + ".samples", "expected one base64-encoded byte per grid point");
  return { width, height, samples };
}

export function parseRecipe(input: unknown): Recipe {
  const value = record(input, "recipe", [
    "version", "id", "name", "notes", "aspect", "seaLevel", "land", "ridges",
    "rivers", "lakes", "passes", "biomes", "zones", "sites", "objectives", "relief",
  ]);
  if (value.version !== 1) invalid("recipe.version", "expected version 1");
  if (value.notes !== undefined && typeof value.notes !== "string")
    invalid("recipe.notes", "expected text");

  const relief = value.relief === undefined ? undefined : parseRelief(value.relief);
  const zoneNames = new Set<string>();
  const zones = list(value.zones, "recipe.zones", (entry, path) => {
    const zone = record(entry, path, ["name", "points"]);
    const name = text(zone.name, `${path}.name`);
    if (zoneNames.has(name)) invalid(`${path}.name`, "duplicate zone");
    zoneNames.add(name);
    return { name, points: polygon(zone.points, `${path}.points`) };
  });
  const biomeZones = new Set<string>();
  const biomes = list(value.biomes, "recipe.biomes", (entry, path) => {
    const biome = record(entry, path, ["zone", "forest", "rock", "treeline", "forestSeed"]);
    const zone = text(biome.zone, `${path}.zone`);
    if (!zoneNames.has(zone)) invalid(`${path}.zone`, "unknown zone");
    if (biomeZones.has(zone)) invalid(`${path}.zone`, "duplicate biome");
    biomeZones.add(zone);
    const { treeline, forestSeed } = biome;
    if (treeline !== undefined && !(typeof treeline === "number" && treeline > 0 && Number.isFinite(treeline)))
      invalid(`${path}.treeline`, "expected a positive number");
    if (forestSeed !== undefined && (typeof forestSeed !== "number" || !Number.isInteger(forestSeed) || forestSeed < 0 || forestSeed > 0x7fffffff))
      invalid(`${path}.forestSeed`, "expected a non-negative 32-bit seed");
    if (forestSeed !== undefined && treeline === undefined)
      invalid(`${path}.forestSeed`, "requires a treeline");
    return {
      zone, forest: unit(biome.forest, `${path}.forest`), rock: unit(biome.rock, `${path}.rock`),
      ...(treeline === undefined ? {} : { treeline }),
      ...(forestSeed === undefined ? {} : { forestSeed }),
    };
  });
  let hasCapital = false;
  const objectives = list(value.objectives, "recipe.objectives", (entry, path) => {
    const objective = record(entry, path, ["name", "at", "capital"]);
    if (objective.capital !== undefined && typeof objective.capital !== "boolean")
      invalid(`${path}.capital`, "expected a boolean");
    const capital = objective.capital === true;
    if (capital && hasCapital) invalid(`${path}.capital`, "a capital is already marked");
    hasCapital ||= capital;
    return { ...namedPoint(objective, path), capital };
  });
  return {
    version: value.version,
    id: text(value.id, "recipe.id"),
    name: text(value.name, "recipe.name"),
    notes: value.notes,
    aspect: pair(value.aspect, "recipe.aspect", positiveInteger),
    seaLevel: unit(value.seaLevel, "recipe.seaLevel"),
    ...(relief && { relief }),
    land: list(value.land, "recipe.land", shape, 1),
    ridges: list(value.ridges, "recipe.ridges", (entry, path) => {
      const ridge = record(entry, path, ["points", "height", "width"]);
      return {
        points: line(ridge.points, `${path}.points`),
        height: unit(ridge.height, `${path}.height`),
        width: positiveUnit(ridge.width, `${path}.width`),
      };
    }),
    rivers: list(value.rivers, "recipe.rivers", (entry, path) => {
      const river = record(entry, path, ["points", "width", "fords"]);
      return {
        points: line(river.points, `${path}.points`),
        width: positiveUnit(river.width, `${path}.width`),
        fords: list(river.fords, `${path}.fords`, unit),
      };
    }),
    lakes: list(value.lakes, "recipe.lakes", shape),
    passes: list(value.passes, "recipe.passes", pair),
    biomes,
    zones,
    sites: list(value.sites, "recipe.sites", (entry, path) =>
      namedPoint(record(entry, path, ["name", "at"]), path), 1),
    objectives,
  };
}
