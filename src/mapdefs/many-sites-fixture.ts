import type { RecipeDef } from "./def";
import data from "./many-sites-fixture.recipe.json";
import { parseRecipe } from "./schema";

const recipe = parseRecipe(data);

export const manySitesFixture = {
  kind: "recipe",
  id: recipe.id,
  recipe,
  size: { width: 128, height: 160 },
  seats: 6,
  climate: "Temperate",
  pace: 1,
  rules: { cliffs: false, guns: false },
  weather: { snow: 0.43 },
  zones: [],
  look: { alpine: false, conifers: 0.19, artProfile: "fixture-grounds" },
} satisfies RecipeDef;
