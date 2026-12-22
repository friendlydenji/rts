import { MAPS } from "../maps";
import { GOODS, JOBS, MAP_SIZES, MODES, sizeScale, TEMPLATES, TROOPS, type World } from "../world/model";
import type { MapDef, RecipeDef } from "./def";
import { manySitesFixture } from "./many-sites-fixture";
import { akitsu } from "./akitsu";
import { recipeFixture } from "./recipe-fixture";

export type { ClimateClock, MapDef, MapLook, MapRules, MapWeather, Pace, RecipeDef, WeatherZone } from "./def";

type LegacyName = (typeof TEMPLATES)[number];
const plain = { cliffs: false, guns: true } as const;
const legacy = (
  id: LegacyName,
  rules: MapDef["rules"],
  weather: MapDef["weather"],
  look: MapDef["look"],
): MapDef => ({
  kind: "procedural",
  id,
  climate: MAPS[id].climate,
  pace: "scaled",
  rules,
  weather,
  zones: [],
  look,
});

/** Legacy procedural templates. Authored maps have their own fixed dimensions. */
export const MAP_DEFS: Record<LegacyName, MapDef> = {
  "River Basin": legacy(
    "River Basin",
    plain,
    { snow: 0.43 },
    { alpine: false, conifers: 0.19 },
  ),
  "Tidal Coast": legacy(
    "Tidal Coast",
    plain,
    { snow: 0.43 },
    { alpine: false, conifers: 0.19 },
  ),
  "Frost Valley": legacy(
    "Frost Valley",
    { cliffs: true, guns: true },
    { snow: 0.82 },
    { alpine: true, conifers: 0.87 },
  ),
  "Trade Wind Isles": legacy(
    "Trade Wind Isles",
    plain,
    { snow: 0.43 },
    { alpine: false, conifers: 0.19 },
  ),
};
export const MAP_IDS = Object.keys(MAP_DEFS) as readonly LegacyName[];

const recipes = new Map<string, RecipeDef>([
  [recipeFixture.id, recipeFixture],
  [manySitesFixture.id, manySitesFixture],
  [akitsu.id, akitsu],
]);

export const mapTitle = (def: MapDef) => def.kind === "recipe" ? def.recipe.name : def.id;
/** Release catalogue. The remaining definitions are regression fixtures only. */
export const MAP_CHOICES: readonly [string, string][] = [[akitsu.id, mapTitle(akitsu)]];
export const isPlayableMap = (id: string) => MAP_CHOICES.some(([template]) => template === id);
export const defaultMap = MAP_CHOICES[0][0];

export const mapModes = (def: MapDef) =>
  def.kind === "recipe" && def.recipe.objectives.length === 0 ? [MODES[1]] as const : MODES;

export const findMapDef = (template: string): MapDef | undefined =>
  recipes.get(template) ??
  (Object.hasOwn(MAP_DEFS, template) ? MAP_DEFS[template as LegacyName] : undefined);

/** Unknown names fall back for the generator. Room admission uses an exact lookup. */
export const mapDef = (template: string): MapDef =>
  findMapDef(template) ?? MAP_DEFS["River Basin"];

const jobsWithoutGunners = JOBS.filter((job) => job !== "Gunner");
const troopsWithoutGunners = TROOPS.filter((job) => job !== "Gunner");
const goodsWithoutGuns = GOODS.filter((good) => good !== "guns");
const cartsOnly = ["carts"] as const;
const workshopCatalogue = ["guns", "carts"] as const;

type MapIdentity = Pick<World, "template">;
export const gunsEnabled = (world: MapIdentity) => mapDef(world.template).rules.guns;
export const workshopProducts = (world: MapIdentity) =>
  gunsEnabled(world) ? workshopCatalogue : cartsOnly;
export const jobsOn = (world: MapIdentity, military = false) =>
  gunsEnabled(world) ? (military ? TROOPS : JOBS) : (military ? troopsWithoutGunners : jobsWithoutGunners);
export const goodsOn = (world: MapIdentity) => gunsEnabled(world) ? GOODS : goodsWithoutGuns;

/** Players a room on this map can hold, before solo play is considered. */
export function maxPlayers(template: string, mapSize: number) {
  const def = mapDef(template);
  if (def.kind === "recipe") return mapSize === def.size.width ? def.seats : 0;
  // Procedural maps grow with the player count: 384 for two, 576 for four, 768 for eight.
  return [2, 4, 8][MAP_SIZES.findIndex((size) => size === mapSize)] ?? 0;
}
export const validMapSize = (template: string, mapSize: number) =>
  maxPlayers(template, mapSize) > 0;
/** The seat limit of a room: one seat for solo play, otherwise the map's. */
export const seatLimit = (o: {
  template: string;
  mapSize: number;
  solo: boolean;
}) => (o.solo ? 1 : maxPlayers(o.template, o.mapSize));

/** Movement pace multiplier for a world: 1 is the 384-cell map's pace. */
export const paceOf = (
  world: { template: string; width: number },
  def: MapDef = mapDef(world.template),
) => (def.pace === "scaled" ? sizeScale(world) : def.pace);
