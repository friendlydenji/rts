import { japanPilotClock } from "./climate";
import type { MapWeather, RecipeDef, WeatherZone } from "./def";
import { parseRecipe } from "./schema";
import data from "./akitsu.recipe.json";

const recipe = parseRecipe(data);
const regionalWeather: Record<string, Partial<MapWeather>> = {
  north: { snow: 0.86, blizzard: 0.42, drought: 0.08 },
  central: { snow: 0.49, blizzard: 0.26, drought: 0.18 },
  south: { snow: 0.13, blizzard: 0.12, drought: 0.30, storm: 0.25 },
};
const zones = recipe.zones.map(({ name, points }): WeatherZone => ({
  kind: "polygon", name, points, odds: regionalWeather[name] ?? {},
}));

export const akitsu = {
  kind: "recipe",
  id: recipe.id,
  recipe,
  size: { width: 1536, height: 2304 },
  seats: 8,
  climate: "Temperate",
  pace: 0.65,
  rules: { cliffs: true, guns: true, guerrilla: true, forestry: true, freeStart: true },
  weather: { snow: 0.43, drought: 0.15, blizzard: 0.25, fog: 0.08 },
  zones,
  clock: japanPilotClock,
  look: { alpine: false, reliefScale: 0.19, conifers: 0.32, artProfile: "akitsu" },
} satisfies RecipeDef;
