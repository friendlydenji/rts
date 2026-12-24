import { mapDef } from "./mapdefs";
import {
  cell,
  xy,
  dist,
  neighbors,
  COST,
  STRIDE,
  sizeScale,
  type World,
  type Building,
} from "./world";

export const BUILD_RADIUS = 12;
export const WALL_RADIUS = 96;
/** Builder-seconds of labor for one adult at efficiency 1. Walls and gates are counted per cell. */
export const LABOR: Record<Building, number> = {
  Housing: 240,
  Walls: 4,
  Granary: 120,
  Barracks: 120,
  Smithy: 120,
  Workshop: 120,
  Boatyard: 150,
  Stable: 120,
  Gate: 100,
  Watchtower: 60,
  "Field depot": 40,
};
export const laborOf = (work: Pick<Placement, "kind" | "cells">) =>
  work.kind === "Walls" ? LABOR.Walls * (work.cells?.length ?? 0) : LABOR[work.kind];
/** Hit points of one wall or gate cell. A besieger damages the cell it stands next to. */
export const cellHp = (kind: Building) => (kind === "Gate" ? 300 : 200);
/** Wood and stone to build or repair one whole wall or gate cell. */
export const cellCost = (kind: Building): [number, number] => (kind === "Gate" ? COST.Gate : [2, 3]);
export const FOUNDING_COST = { wood: 24, stone: 4 };
export const FOUNDING_PEOPLE = 4;
export const TOWN_SPACING = 28;

export interface Placement {
  kind: Building;
  at: number;
  cells?: number[];
  end?: number;
  progress: number;
  /** Hit points lost per wall or gate cell. A cell that has lost them all is destroyed and leaves `cells`. */
  damage?: Record<number, number>;
  /** The owner has asked builders to repair this work. */
  mend?: boolean;
}

export const inside = (world: World, at: number) =>
  Number.isInteger(at) &&
  at >= 0 &&
  xy(at).x < world.width &&
  xy(at).z < world.height;

export const cliff = (world: World, at: number) =>
  mapDef(world.template).rules.cliffs &&
  world.tiles.ground(at) === "rock" &&
  world.tiles.elevation[at] >= 30 * sizeScale(world);

export const land = (world: World, at: number) =>
  inside(world, at) && world.tiles.ground(at) !== "river" && !cliff(world, at);

export function footprint(kind: Building, at: number) {
  const dimensions =
    kind === "Housing"
      ? [7, 9]
      : [
            "Workshop",
            "Barracks",
            "Stable",
            "Granary",
            "Smithy",
            "Boatyard",
          ].includes(kind)
        ? [3, 3]
        : [1, 1];
  const { x, z } = xy(at);
  const result: number[] = [];
  for (let dz = -(dimensions[1] >> 1); dz <= dimensions[1] >> 1; dz++)
    for (let dx = -(dimensions[0] >> 1); dx <= dimensions[0] >> 1; dx++)
      result.push(
        x + dx < 0 || x + dx >= STRIDE || z + dz < 0 ? -1 : cell(x + dx, z + dz),
      );
  return result;
}

// Rasterize a segment with four-connected steps so diagonal walls cannot leak.
export function wallLine(start: number, end: number) {
  let { x, z } = xy(start);
  const target = xy(end),
    dx = Math.abs(target.x - x),
    dz = Math.abs(target.z - z);
  const line = [start];
  let i = 0,
    j = 0;
  while (i < dx || j < dz) {
    if (j === dz || (i < dx && (i + 0.5) * dz < (j + 0.5) * dx)) {
      x += Math.sign(target.x - x);
      i++;
    } else {
      z += Math.sign(target.z - z);
      j++;
    }
    line.push(cell(x, z));
  }
  return line;
}

export function buildingCost(
  work: Pick<Placement, "kind" | "end" | "cells">,
): [number, number] {
  return work.end === undefined
    ? COST[work.kind]
    : [2 * (work.cells?.length ?? 0), 3 * (work.cells?.length ?? 0)];
}

export function checkPlacement(
  world: World,
  home: number,
  kind: Building,
  at: number,
  end: number | undefined,
  occupied: ReadonlyMap<number, Building | "reserved">,
) {
  const invalid = (reason: string) => ({
    cells: [] as number[],
    port: undefined as number | undefined,
    reason,
  });
  if (!inside(world, at) || (end !== undefined && !inside(world, end)))
    return invalid("Outside map");
  if (kind !== "Walls" && kind !== "Boatyard" && dist(home, at) > BUILD_RADIUS)
    return invalid("Outside build area");
  if (kind === "Walls" && (end === undefined || dist(at, end) > WALL_RADIUS))
    return invalid("Choose a shorter wall segment");
  if (kind === "Walls" && [at, end!].some((v) => dist(home, v) > WALL_RADIUS))
    return invalid("Outside wall area");
  const cells = kind === "Walls" ? wallLine(at, end!) : footprint(kind, at);
  const first = cells[0],
    last = cells[cells.length - 1];
  const active = cells.filter(
    (v) =>
      !(
        kind === "Walls" &&
        (v === first || v === last) &&
        (cliff(world, v) ||
          occupied.get(v) === "Walls" ||
          occupied.get(v) === "Gate")
      ),
  );
  if (active.some((v) => !inside(world, v))) return invalid("Outside map");
  const ports = (v: number) =>
    neighbors(v).filter(
      (n) =>
        inside(world, n) &&
        world.tiles.ground(n) === "river" &&
        neighbors(n).some(
          (m) => inside(world, m) && world.tiles.ground(m) === "river",
        ),
    );
  const port =
    kind === "Boatyard"
      ? (ports(at)[0] ?? cells.filter((v) => land(world, v)).flatMap(ports)[0])
      : undefined;
  if (kind === "Boatyard" && (port === undefined || !land(world, at)))
    return invalid("Requires shoreline");
  const ground =
    kind === "Boatyard" ? active.filter((v) => land(world, v)) : active;
  if (kind === "Boatyard" && active.some((v) => cliff(world, v)))
    return invalid("Ground is impassable");
  if (!ground.length || ground.some((v) => !land(world, v)))
    return invalid("Ground is impassable");
  if (ground.some((v) => occupied.has(v))) return invalid("Occupied");
  return { cells: ground, port, reason: "" };
}

export function enclosure(
  world: World,
  home: number,
  blocked: ReadonlySet<number>,
) {
  const visited = new Map([[home, home]]),
    queue = [home];
  const obstacle = (at: number) => !land(world, at) || blocked.has(at);
  function gap(outside: number) {
    let best = outside,
      score = 0,
      current = outside;
    while (current !== home) {
      const { x, z } = xy(current);
      const width =
        Number(obstacle(cell(x - 1, z))) + Number(obstacle(cell(x + 1, z)));
      const depth =
        Number(obstacle(cell(x, z - 1))) + Number(obstacle(cell(x, z + 1)));
      const narrow = Math.max(width, depth);
      if (narrow >= score && narrow > 0) {
        best = current;
        score = narrow;
      }
      current = visited.get(current)!;
    }
    return { cells: [] as number[], opening: best };
  }
  for (let i = 0; i < queue.length; i++) {
    const at = queue[i];
    if (dist(at, home) >= WALL_RADIUS || neighbors(at).length < 4)
      return gap(at);
    for (const next of neighbors(at)) {
      if (!inside(world, next)) return gap(at);
      if (obstacle(next) || visited.has(next)) continue;
      visited.set(next, at);
      queue.push(next);
    }
  }
  return { cells: queue, opening: undefined };
}
