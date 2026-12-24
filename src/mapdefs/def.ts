import type { Recipe, RecipePoint } from "./schema";

/** Rules that change how a map plays. */
export interface MapRules {
  /** High rock counts as an impassable cliff. */
  cliffs: boolean;
  /** Workshops can produce guns and residents can train as Gunners. */
  guns: boolean;
  /** Parties may march as guerrillas and hide in forest, or at sea in dense fog. */
  guerrilla?: boolean;
  /** Woodcutters thin real forest cells, which regrow only while few cut them. */
  forestry?: boolean;
  /** A lord may place the first fortress on any suitable land, not only at a founding site. */
  freeStart?: boolean;
}
/** Season-specific event probabilities. Blizzard is the share of snow events. */
export interface MapWeather {
  snow: number;
  drought?: number;
  storm?: number;
  blizzard?: number;
  /** Share of events that are dense fog. Fog replaces clear weather and only matters to hiding. */
  fog?: number;
}

export type WeatherZone = { name: string; odds: Partial<MapWeather> } & (
  | { kind: "rectangle"; min: RecipePoint; max: RecipePoint }
  | { kind: "polygon"; points: readonly RecipePoint[] }
);

export interface ClimateClock {
  seasonSeconds: number;
  eventSeconds: number;
}
/** How the map is drawn. Never read by the simulation. */
export interface MapLook {
  /** Cold, grey ground colors. */
  alpine: boolean;
  /** Vertical display scale for surveyed relief. Game elevation stays in simulation units. */
  reliefScale?: number;
  /** Share of trees drawn as conifers on temperate maps. */
  conifers: number;
  /** Client artwork catalogue entry. Legacy artwork is the default. */
  artProfile?: string;
}
/**
 * How fast parties and vessels move, relative to the 384-cell map
 * (8.2 land cells and 5.5 sea cells per game second). "scaled" grows the
 * pace with the map's width, so crossing any legacy map takes about as long.
 * A number fixes it, so a larger map means longer marches.
 */
export type Pace = "scaled" | number;
interface MapDefBase {
  id: string;
  climate: "Temperate" | "Tropical";
  pace: Pace;
  rules: MapRules;
  weather: MapWeather;
  zones: readonly WeatherZone[];
  clock?: ClimateClock;
  look: MapLook;
}
/** A map made by the noise generator from a landform layout in `src/maps.ts`. */
export interface ProceduralDef extends MapDefBase {
  kind: "procedural";
}

export interface RecipeDef extends MapDefBase {
  kind: "recipe";
  recipe: Recipe;
  size: Readonly<{ width: number; height: number }>;
  seats: number;
}

export type MapDef = ProceduralDef | RecipeDef;
