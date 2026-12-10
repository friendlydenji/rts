import { mapDef, paceOf } from "../mapdefs";
import { SEASON, type World, xy, YEAR } from "./model";
export const WEATHER = [
  "Clear",
  "Rain",
  "Wind",
  "Storm",
  "Snow",
  "Drought",
] as const;
export type Weather = (typeof WEATHER)[number];
export const TEMPERATE_SEASONS = [
  "Spring",
  "Summer",
  "Autumn",
  "Winter",
] as const;
export const TROPICAL_SEASONS = ["Dry season", "Wet season"] as const;
export function seasonAt(world: World, time: number) {
  const names =
    world.climateType === "Tropical" ? TROPICAL_SEASONS : TEMPERATE_SEASONS;
  const length = YEAR / names.length;
  const index = Math.floor(time / length) % names.length;
  return {
    name: names[index],
    length,
    next: (Math.floor(time / length) + 1) * length,
  };
}
export function climate(w: World, p: number, t: number): Weather {
  const { name } = seasonAt(w, t),
    { x, z } = xy(p);
  const region =
    Math.floor(x / (w.width / 4)) + Math.floor(z / (w.height / 4)) * 4;
  let hash =
    w.seed ^
    Math.imul(1 + Math.floor(t / SEASON), 2654435761) ^
    Math.imul(region + 1, 2246822519);
  hash = Math.imul(hash ^ (hash >>> 16), 2246822519);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489917);
  const r = ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
  if (name === "Wet season")
    return r < 0.22 ? "Storm" : r < 0.72 ? "Rain" : r < 0.85 ? "Wind" : "Clear";
  if (name === "Dry season")
    return r < 0.24
      ? "Drought"
      : r < 0.36
        ? "Rain"
        : r < 0.53
          ? "Wind"
          : "Clear";
  if (name === "Winter") {
    const snow = mapDef(w.template).weather.snow;
    return r < snow
      ? "Snow"
      : r < snow + 0.06
        ? "Rain"
        : r < 0.92
          ? "Wind"
          : "Clear";
  }
  if (name === "Summer")
    return r < 0.19
      ? "Drought"
      : r < 0.3
        ? "Storm"
        : r < 0.48
          ? "Rain"
          : r < 0.6
            ? "Wind"
            : "Clear";
  return r < 0.42 ? "Rain" : r < 0.51 ? "Storm" : r < 0.74 ? "Wind" : "Clear";
}

/** Movement allowances per game second. One game year is sixty seconds. */
export function stepSeconds(
  w: World,
  from: number,
  to: number,
  sea: boolean,
  weather: Weather,
  exhausted = false,
  terrainKnown = true,
) {
  const ground = terrainKnown ? w.tiles.ground(to) : "meadow";
  const start = xy(from), end = xy(to);
  const latitude = end.z - start.z;
  const distance = latitude && end.x !== start.x ? Math.SQRT2 : 1;
  const terrain = sea
    ? 1
    : ground === "rock"
      ? 0.64
      : ground === "forest"
        ? 0.78
        : ground === "bridge"
          ? 0.74
          : 1;
  const conditions = sea
    ? weather === "Storm"
      ? 0.36
      : weather === "Wind"
        ? latitude < 0
          ? 1.2
          : 0.77
        : weather === "Rain"
          ? 0.85
          : weather === "Snow"
            ? 0.8
            : 1
    : weather === "Snow"
      ? 0.59
      : weather === "Storm"
        ? 0.52
        : weather === "Rain"
          ? 0.68
          : 1;
  const speed =
    (sea ? 5.5 : 8.2) *
    paceOf(w) *
    terrain *
    (sea || !terrainKnown
      ? 1
      : 1 -
        Math.min(
          0.08,
          Math.max(0, w.tiles.elevation[to] - w.tiles.elevation[from]) * 0.08,
        )) *
    conditions *
    (exhausted ? 0.6 : 1);
  return distance / speed;
}
