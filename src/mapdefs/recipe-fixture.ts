import type { MapWeather, RecipeDef, WeatherZone } from "./def";
import { japanPilotClock } from "./climate";
import data from "./recipe-fixture.recipe.json";
import { parseRecipe } from "./schema";

const recipe = parseRecipe(data);
const zoneWeather: Record<string, Partial<MapWeather>> = {
  north: { snow: 0.82, blizzard: 0.4 },
  south: { snow: 0.12, drought: 0.35 },
};
const zones = recipe.zones.map(({ name, points }): WeatherZone => ({
  kind: "polygon", name, points, odds: zoneWeather[name] ?? {},
}));

export const recipeFixture = {
  kind: "recipe",
  id: recipe.id,
  recipe,
  size: { width: 64, height: 96 },
  seats: 2,
  climate: "Temperate",
  pace: 1,
  rules: { cliffs: true, guns: false },
  weather: { snow: 0.43, blizzard: 0.2 },
  zones,
  clock: japanPilotClock,
  look: { alpine: false, conifers: 0.19, artProfile: "fixture-basin" },
} satisfies RecipeDef;
