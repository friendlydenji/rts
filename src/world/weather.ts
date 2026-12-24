import { mapDef, paceOf, type MapWeather, type WeatherZone } from "../mapdefs";
import { SEASON, type World, xy, YEAR } from "./model";
export const WEATHER = [
  "Clear",
  "Rain",
  "Wind",
  "Storm",
  "Snow",
  "Drought",
  "Blizzard",
  "Fog",
] as const;
export type Weather = (typeof WEATHER)[number];
export const TEMPERATE_SEASONS = [
  "Spring",
  "Summer",
  "Autumn",
  "Winter",
] as const;
export const TROPICAL_SEASONS = ["Dry season", "Wet season"] as const;
type Season = (typeof TEMPERATE_SEASONS | typeof TROPICAL_SEASONS)[number];

function seasonAtTime(world: World, time: number, duration?: number) {
  const names =
    world.climateType === "Tropical" ? TROPICAL_SEASONS : TEMPERATE_SEASONS;
  const length = duration ?? YEAR / names.length;
  const index = Math.floor(time / length) % names.length;
  return {
    name: names[index],
    length,
    next: (Math.floor(time / length) + 1) * length,
  };
}
export function seasonAt(world: World, time: number) {
  return seasonAtTime(world, time, mapDef(world.template).clock?.seasonSeconds);
}

function contains(zone: WeatherZone, x: number, z: number) {
  if (zone.kind === "rectangle")
    return x >= zone.min[0] && x <= zone.max[0] && z >= zone.min[1] && z <= zone.max[1];
  let inside = false;
  const points = zone.points;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [ax, az] = points[j], [bx, bz] = points[i];
    if ((az > z) !== (bz > z) && x < ax + (z - az) * (bx - ax) / (bz - az))
      inside = !inside;
  }
  return inside;
}

function roll(seed: number, slot: number, region: number) {
  let hash = seed ^ Math.imul(slot + 1, 2654435761) ^ Math.imul(region + 1, 2246822519);
  hash = Math.imul(hash ^ (hash >>> 16), 2246822519);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489917);
  return ((hash ^ (hash >>> 16)) >>> 0) / 4294967296;
}

function eventWeather(name: Season, r: number, odds: MapWeather): Weather {
  // Fog takes the top of the roll, where clear weather sits, so maps without fog odds are unchanged.
  if (r >= 1 - (odds.fog ?? 0)) return "Fog";
  if (name === "Wet season") {
    const stormShift = (odds.storm ?? 0.22) - 0.22;
    return r < 0.22 + stormShift ? "Storm" : r < 0.72 + stormShift ? "Rain"
      : r < 0.85 + stormShift ? "Wind" : "Clear";
  }
  if (name === "Dry season") {
    const droughtShift = (odds.drought ?? 0.24) - 0.24;
    return r < 0.24 + droughtShift ? "Drought" : r < 0.36 + droughtShift ? "Rain"
      : r < 0.53 + droughtShift ? "Wind" : "Clear";
  }
  if (name === "Winter")
    return r < odds.snow * (odds.blizzard ?? 0) ? "Blizzard" : r < odds.snow ? "Snow"
      : r < odds.snow + 0.06 ? "Rain" : r < 0.92 ? "Wind" : "Clear";
  if (name === "Summer") {
    const drought = odds.drought ?? 0.19;
    const shift = (drought - 0.19) + ((odds.storm ?? 0.11) - 0.11);
    return r < drought ? "Drought" : r < 0.3 + shift ? "Storm" : r < 0.48 + shift ? "Rain"
      : r < 0.6 + shift ? "Wind" : "Clear";
  }
  const stormShift = (odds.storm ?? 0.09) - 0.09;
  return r < 0.42 ? "Rain" : r < 0.51 + stormShift ? "Storm"
    : r < 0.74 + stormShift ? "Wind" : "Clear";
}

export function climate(w: World, p: number, t: number): Weather {
  const def = mapDef(w.template);
  const { x, z } = xy(p);
  const grid = Math.floor(x / (w.width / 4)) + Math.floor(z / (w.height / 4)) * 4;
  const zone = def.zones.findIndex((zone) =>
    contains(zone, x / Math.max(1, w.width - 1), z / Math.max(1, w.height - 1)),
  );
  const region = zone < 0 ? grid : 16 + zone;
  const odds = zone < 0 ? def.weather : { ...def.weather, ...def.zones[zone].odds };
  if (!def.clock) return eventWeather(seasonAtTime(w, t).name, roll(w.seed, Math.floor(t / SEASON), region), odds);

  const { eventSeconds, seasonSeconds } = def.clock;
  // Each region has a seeded phase and a clear interval with independently jittered onset.
  // An event always fits inside its slot, including when it crosses a season boundary.
  const gap = Math.max(1, Math.floor(eventSeconds / 4));
  const length = eventSeconds + gap;
  const phase = Math.floor(roll(w.seed ^ 0x79a31121, 0, region) * eventSeconds);
  if (t < phase) return "Clear";
  const slot = Math.floor((t - phase) / length);
  const start = phase + slot * length + Math.floor(roll(w.seed ^ 0x38cc2d19, slot, region) * gap);
  if (t < start || t >= start + eventSeconds) return "Clear";
  return eventWeather(seasonAtTime(w, start, seasonSeconds).name, roll(w.seed, slot, region), odds);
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
  /** A guerrilla party creeps through forest, or through fog at sea, slower the more people it has. */
  stealth?: { people: number; convoy: boolean },
  /** The destination was forest that has been cut back to nothing. */
  cleared = false,
) {
  const terrainGround = terrainKnown ? w.tiles.ground(to) : "meadow";
  const ground = cleared && terrainGround === "forest" ? "meadow" : terrainGround;
  const start = xy(from), end = xy(to);
  const latitude = end.z - start.z;
  const distance = latitude && end.x !== start.x ? Math.SQRT2 : 1;
  const hiding = stealth && (sea ? weather === "Fog" : ground === "forest");
  const terrain = hiding
    ? Math.max(0.25, 0.78 / (1 + stealth.people / 100)) * (stealth.convoy ? 0.65 : 1)
    : sea
    ? 1
    : ground === "rock"
      ? 0.64
      : ground === "forest"
        ? 0.78
        : ground === "bridge"
          ? 0.74
          : 1;
  const conditions = weather === "Blizzard" ? (sea ? 0.52 : 0.42) : sea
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
