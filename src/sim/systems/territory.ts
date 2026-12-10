import { checkPlacement, cliff, enclosure } from "../../settlement";
import {
  STRIDE,
  TOWN_RADIUS,
  dist,
  emptyStock,
  neighbors,
  route,
  type Building,
} from "../../world";
import { GameState, need, type Realm } from "../state";

export function domain(game: GameState, p: Realm, at: number) {
  const cells = game.regionCells.get(p);
  return cells ? cells.has(at) : dist(game.home(p), at) <= townRadius(game, p);
}
export function territoryChanged(game: GameState) {
  game.barriers.clear();
  game.gates.clear();
  game.wallWorks.clear();
  game.townWalls.clear();
  game.regionCells.clear();
  game.pathsToWork.clear();
  const towns = game.towns();
  const closed = new Map<string, Set<number>>();
  for (const town of towns) {
    const loop = closed.get(town.id) ?? new Set<number>();
    closed.set(town.id, loop);
    for (const work of town.works) {
      if (work.progress !== 1 || !work.cells) continue;
      if (work.kind === "Gate") {
        loop.add(work.at);
        game.gates.set(work.at, town.id);
        game.wallWorks.set(work.at, { town, work });
      }
      if (work.kind !== "Walls") continue;
      for (const at of work.cells) {
        game.barriers.set(at, town);
        game.wallWorks.set(at, { town, work });
        loop.add(at);
      }
    }
  }
  for (const town of towns) {
    if (
      !town.works.some(
        (w) => w.kind === "Walls" && w.end !== undefined && w.progress === 1,
      )
    )
      continue;
    const region = enclosure(game.world, game.home(town), closed.get(town.id)!);
    game.townWalls.set(town, region);
    if (region.cells.length) game.regionCells.set(town, new Set(region.cells));
  }
}
export function passable(game: GameState, p: Realm, at: number, sea = false) {
  if (sea) return true;
  if (cliff(game.world, at) || game.barriers.has(at)) return false;
  const owner = game.gates.get(at);
  return owner === undefined || owner === p.id;
}
export function findPath(
  game: GameState,
  p: Realm,
  from: number,
  to: number,
  sea = false,
) {
  return route(game.world, from, to, { sea, blocked: (at) => !passable(game, p, at, sea) });
}
export function occupiedCells(game: GameState) {
  const occupied = new Map<number, Building | "reserved">();
  for (const at of [
    ...game.world.objectives,
    ...game.world.sites.map((site) => site.at),
  ])
    occupied.set(at, "reserved");
  for (const town of game.towns()) {
    occupied.set(game.home(town), "reserved");
    for (const crop of town.crops) occupied.set(crop.at, "reserved");
    for (const work of town.works)
      for (const at of work.cells ?? [work.at]) occupied.set(at, work.kind);
  }
  return occupied;
}
export function place(
  game: GameState,
  p: Realm,
  kind: Building,
  at: number,
  end?: number,
) {
  if (!["Walls", "Watchtower", "Field depot", "Gate"].includes(kind))
    need(
      !p.works.some((w) => w.kind === kind),
      "This district is already planned.",
    );
  const from = game.home(p);
  const result = checkPlacement(
    game.world,
    from,
    kind,
    at,
    end,
    occupiedCells(game),
  );
  need(!result.reason, result.reason);
  const workerAt = (
    kind === "Walls" || kind === "Boatyard" ? result.cells : [at]
  ).find((v) => findPath(game, p, from, v));
  need(workerAt !== undefined, "Builders cannot reach this site.");
  p.works.push({
    kind,
    at,
    end,
    cells: result.cells,
    port: result.port,
    workerAt,
    progress: 0,
    stock: emptyStock(),
    hp: kind === "Walls" || kind === "Gate" ? 60 : undefined,
  });
}
export function port(game: GameState, p: Realm) {
  const placed = p.works.find(
    (w) => w.kind === "Boatyard" && w.progress === 1 && w.port !== undefined,
  );
  if (placed?.port !== undefined) return placed.port;
  const key = game.home(p);
  const cached = game.ports.get(key);
  if (cached !== undefined) return cached;
  const base = game.home(p);
  let closest = -1,
    distance = Infinity;
  for (let at = 0; at < game.world.tiles.length; at++) {
    const x = at % STRIDE;
    if (x >= game.world.width || game.world.tiles.ground(at) !== "river")
      continue;
    const next = dist(at, base);
    if (
      next < distance &&
      neighbors(at).some(
        (n) =>
          n < game.world.tiles.length &&
          n % STRIDE < game.world.width &&
          game.world.tiles.ground(n) === "river",
      )
    ) {
      closest = at;
      distance = next;
    }
  }
  need(closest >= 0, "No navigable port on this map.");
  game.ports.set(key, closest);
  return closest;
}
export function townRadius(game: GameState, p: Realm) {
  return p.works.some(
    (w) => w.kind === "Walls" && w.progress === 1 && w.end === undefined,
  )
    ? 15
    : game.built(p, "Housing")
      ? 11
      : TOWN_RADIUS;
}
