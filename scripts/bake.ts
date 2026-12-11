import { mkdir, mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { mapDef, type RecipeDef } from "../src/mapdefs";
import { land } from "../src/settlement";
import { cell, xy } from "../src/world/model";
import { rasterizeRecipe } from "../src/world/raster";

const usage = "Usage: npm run bake -- <mapId> --size WxH [--seed n] [--out dir]";
const rawMax = 65535;

function options(args: string[]) {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      size: { type: "string" },
      seed: { type: "string" },
      out: { type: "string" },
      help: { type: "boolean", short: "h" },
    },
  });
  if (values.help) return undefined;
  if (positionals.length !== 1) throw new Error(usage);
  const [mapId] = positionals;
  const def = mapDef(mapId);
  if (def.kind !== "recipe") throw new Error(`No authored recipe found for map "${mapId}".`);
  const match = /^(\d+)[xX](\d+)$/.exec(values.size ?? "");
  if (!match) throw new Error("--size must be WxH, for example 129x129.");
  const size = { width: Number(match[1]), height: Number(match[2]) };
  if (size.width < 33 || size.height < 33)
    throw new Error("--size needs at least 33 cells on each axis.");
  const seedText = values.seed ?? "0";
  const seed = Number(seedText);
  if (!/^-?\d+$/.test(seedText) || !Number.isSafeInteger(seed))
    throw new Error("--seed must be a safe integer.");
  if (values.out === "") throw new Error("--out must name an output directory.");
  return { def, raster: { seed, size }, output: resolve(values.out ?? join(".tmp", "bake", def.id)) };
}

function filesFor(def: RecipeDef, raster: Parameters<typeof rasterizeRecipe>[1]) {
  const { world, channels } = rasterizeRecipe(def, raster);
  const { tiles, width, height, seed } = world;
  let min = Infinity, max = -Infinity;
  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++) {
      const value = tiles.elevation[cell(x, z)];
      min = Math.min(min, value);
      max = Math.max(max, value);
    }
  const encode = (value: number) => min === max ? 0 : Math.round((value - min) / (max - min) * rawMax);
  const count = width * height;
  const elevations = Buffer.alloc(count * 2);
  const masks = {
    water: Buffer.alloc(count),
    river: Buffer.alloc(count),
    forest: Buffer.alloc(count),
    rock: Buffer.alloc(count),
    beach: Buffer.alloc(count),
    buildable: Buffer.alloc(count),
  };
  for (let z = 0; z < height; z++)
    for (let x = 0; x < width; x++) {
      const at = cell(x, z), offset = z * width + x;
      const ground = tiles.ground(at);
      elevations.writeUInt16LE(encode(tiles.elevation[at]), offset * 2);
      masks.water[offset] = tiles.depth[at] > 0 ? 255 : 0;
      masks.river[offset] = channels[at];
      masks.forest[offset] = ground === "forest" ? 255 : 0;
      masks.rock[offset] = ground === "rock" ? 255 : 0;
      masks.beach[offset] = ground === "beach" ? 255 : 0;
      masks.buildable[offset] = land(world, at) ? 255 : 0;
    }
  const { recipe } = def;
  const capitalIndex = Math.max(0, recipe.objectives.findIndex(({ capital }) => capital));
  const metadata = {
    mapId: def.id,
    name: recipe.name,
    recipeVersion: recipe.version,
    width,
    height,
    seed,
    seaLevel: recipe.seaLevel,
    seaLevelHeight: 0,
    heightRange: { min, max },
    sites: recipe.sites.map(({ name, at }, i) => ({
      name, normalized: at, pixel: xy(world.sites[i].at),
    })),
    objectives: recipe.objectives.map(({ name, at }, i) => ({
      name, normalized: at, pixel: xy(world.objectives[i]), capital: i === capitalIndex,
    })),
    zones: recipe.zones,
  };
  return {
    "height16.raw": elevations,
    "water.raw": masks.water,
    "river.raw": masks.river,
    "forest.raw": masks.forest,
    "rock.raw": masks.rock,
    "beach.raw": masks.beach,
    "buildable.raw": masks.buildable,
    "bake.json": JSON.stringify(metadata, null, 2) + "\n",
  };
}

async function writeBake(output: string, files: ReturnType<typeof filesFor>) {
  const parent = dirname(output);
  await mkdir(parent, { recursive: true });
  const staging = await mkdtemp(join(parent, ".bake-"));
  try {
    for (const [name, data] of Object.entries(files)) await writeFile(join(staging, name), data);
    await rename(staging, output);
  } catch (error) {
    if (error instanceof Error && "code" in error &&
        (error.code === "EEXIST" || error.code === "ENOTEMPTY" || error.code === "ENOTDIR"))
      throw new Error(`Cannot publish bake to "${output}". Choose an unused or empty output directory.`);
    throw error;
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

try {
  const settings = options(process.argv.slice(2));
  if (!settings) {
    console.log(usage);
  } else {
    await writeBake(settings.output, filesFor(settings.def, settings.raster));
    console.log(`Exported ${settings.def.id} (${settings.raster.size.width} × ${settings.raster.size.height}) to ${settings.output}`);
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
