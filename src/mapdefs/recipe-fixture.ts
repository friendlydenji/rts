import type { RecipeDef } from "./def";
import data from "./recipe-fixture.recipe.json";
import { parseRecipe } from "./schema";

const recipe = parseRecipe(data);

export const recipeFixture = {
  kind: "recipe",
  id: recipe.id,
  recipe,
  size: { width: 64, height: 96 },
  seats: 2,
  climate: "Temperate",
  pace: 1,
  rules: { cliffs: true, guns: false },
  weather: { snow: 0.43 },
  look: { alpine: false, conifers: 0.19 },
} satisfies RecipeDef;
