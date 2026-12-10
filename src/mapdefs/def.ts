/** Rules that change how a map plays. */
export interface MapRules {
  /** High rock counts as an impassable cliff. */
  cliffs: boolean;
}
/** Weather odds that belong to the map rather than to its climate type. */
export interface MapWeather {
  /** Chance that a winter weather roll is snow. */
  snow: number;
}
/** How the map is drawn. Never read by the simulation. */
export interface MapLook {
  /** Cold, grey ground colors. */
  alpine: boolean;
  /** Share of trees drawn as conifers on temperate maps. */
  conifers: number;
}
/**
 * How fast parties and vessels move, relative to the 384-cell map
 * (8.2 land cells and 5.5 sea cells per game second). "scaled" grows the
 * pace with the map's width, so crossing any legacy map takes about as long.
 * A number fixes it, so a larger map means longer marches.
 */
export type Pace = "scaled" | number;
/** A map made by the noise generator from a landform layout in `src/maps.ts`. */
export interface ProceduralDef {
  kind: "procedural";
  id: string;
  climate: "Temperate" | "Tropical";
  pace: Pace;
  rules: MapRules;
  weather: MapWeather;
  look: MapLook;
}
export type MapDef = ProceduralDef;
