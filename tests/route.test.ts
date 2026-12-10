import assert from "node:assert/strict";
import { test } from "node:test";
import {
  STRIDE,
  Tiles,
  cell,
  makeWorld,
  route,
  xy,
  type World,
} from "../src/world";

/** FNV-1a over every cell of every path, with a separator between paths. */
function digest(paths: (number[] | null)[]) {
  let h = 2166136261;
  const mix = (n: number) => {
    h = Math.imul(h ^ (n & 0xffff), 16777619);
    h = Math.imul(h ^ (n >>> 16), 16777619);
  };
  for (const path of paths) {
    mix(path ? path.length : -1);
    for (const step of path ?? []) mix(step);
  }
  return (h >>> 0).toString(16);
}

function checkedRoute(world: World, from: number, to: number, sea = false, blocked = new Set<number>()) {
  const passable = (at: number) => {
    const terrain = world.tiles.ground(at);
    return !blocked.has(at) && (sea ? terrain === "river" || terrain === "bridge" : terrain !== "river");
  };
  const path = route(world, from, to, { sea, blocked: (at) => blocked.has(at) });
  let at = from;
  for (const next of path ?? []) {
    const a = xy(at), b = xy(next);
    assert.ok(Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z)) === 1);
    assert.ok(passable(next));
    if (a.x !== b.x && a.z !== b.z) {
      assert.ok(passable(cell(a.x, b.z)));
      assert.ok(passable(cell(b.x, a.z)));
    }
    at = next;
  }
  return path;
}

/** Land routes between every pair of sites, plus water routes between shore cells. */
function suite(template: string, size: number) {
  const world = makeWorld(76392, template, size);
  const sites = world.sites.map((s) => s.at);
  const land: (number[] | null)[] = [];
  for (let i = 0; i < sites.length; i++)
    for (let j = i + 1; j < sites.length; j++)
      land.push(checkedRoute(world, sites[i], sites[j]));
  // The longest unbroken run of water in any row: a voyage that must exist.
  const sea: (number[] | null)[] = [];
  let best = { from: 0, to: 0, length: 0 };
  for (let z = 0; z < size; z++) {
    let start = -1;
    for (let x = 0; x <= size; x++) {
      const wet = x < size && world.tiles.ground(cell(x, z)) === "river";
      if (wet && start < 0) start = x;
      if (!wet && start >= 0) {
        if (x - start > best.length)
          best = { from: cell(start, z), to: cell(x - 1, z), length: x - start };
        start = -1;
      }
    }
  }
  if (best.length) {
    sea.push(checkedRoute(world, best.from, best.to, true));
    // Same shore, ends swapped, and a cell on land (no water route).
    sea.push(route(world, best.to, best.from, { sea: true }), route(world, best.from, sites[0], { sea: true }));
  }
  // A blocked callback must be honored and must not leak into the next call.
  const wall = new Set(land[0]?.slice(3, 40));
  const around = checkedRoute(world, sites[0], sites[1], false, wall);
  const again = route(world, sites[0], sites[1]);
  return { sea, landHash: digest(land), seaHash: digest(sea), aroundHash: digest([around, again]), world, around, again, wall };
}

// Recorded with eight-direction search and straightening.
const GOLDEN: Record<string, [string, string, string]> = {
  "River Basin:384": ["a00e845e", "7e9a4868", "3e926e45"],
  "Tidal Coast:384": ["df3167cf", "fe45d653", "f0a65845"],
  "Frost Valley:384": ["50c5d6f", "ab428167", "2ec0577d"],
  "Trade Wind Isles:384": ["3996deed", "3894ec20", "774df9b1"],
  "River Basin:576": ["2d2b0383", "7c248d7b", "2af144cc"],
};

test("routes on legacy maps are exactly the recorded ones", () => {
  for (const key of Object.keys(GOLDEN)) {
    const [template, size] = key.split(":");
    const r = suite(template, Number(size));
    const got: [string, string, string] = [r.landHash, r.seaHash, r.aroundHash];
    if (process.env.PRINT) console.log(JSON.stringify(key), JSON.stringify(got));
    else assert.deepEqual(got, GOLDEN[key], key);
  }
});

test("water maps have real voyages and land-only maps have none", () => {
  for (const [template, wet] of [["Tidal Coast", true], ["Trade Wind Isles", true]] as const) {
    const r = suite(template, 384);
    assert.equal(r.sea[0] !== null && r.sea[0].length > 20, wet, template);
    assert.equal(r.sea[2], null, "a land site is not reachable by water");
  }
});

test("a blocked cell is avoided on one call and forgotten on the next", () => {
  const r = suite("River Basin", 384);
  if (r.wall.size && r.around)
    for (const step of r.around) assert.ok(!r.wall.has(step));
  assert.deepEqual(r.again, route(r.world, r.world.sites[0].at, r.world.sites[1].at));
});

test("routes reject targets outside the map and padding columns", () => {
  const tiles = new Tiles(40 * STRIDE);
  for (let z = 0; z < 40; z++)
    for (let x = 0; x < 100; x++) tiles.setGround(cell(x, z), "meadow");
  const world: World = { width: 100, height: 40, seed: 1, template: "River Basin", climateType: "Temperate", tiles, sites: [], objectives: [], capital: 0 };
  assert.ok(route(world, cell(1, 1), cell(98, 38)));
  assert.equal(route(world, cell(1, 1), cell(100, 5)), null, "padding column");
  assert.equal(route(world, cell(1, 1), cell(5, 40)), null, "below the map");
  assert.equal(route(world, cell(1, 1), -4), null);
  const path = route(world, cell(1, 1), cell(98, 38))!;
  assert.equal(path.length, 97);
  for (const at of path) {
    const { x, z } = xy(at);
    assert.ok(Math.abs(z - (1 + (x - 1) * 37 / 97)) <= 0.5);
  }
  const short = cell(2, 2);
  const side = cell(2, 1);
  assert.deepEqual(checkedRoute(world, cell(1, 1), short, false, new Set([side])), [cell(1, 2), short]);
  assert.equal(checkedRoute(world, cell(1, 1), short, false, new Set([side, cell(1, 2), cell(0, 1), cell(1, 0)])), null);
  for (const step of path) assert.ok(xy(step).x < 100 && xy(step).z < 40);
});

/** Reference answer: can a land or water walk join the two cells? Plain flood fill, no shared code. */
function connected(world: World, from: number, to: number, sea: boolean) {
  const open = (p: number) => {
    const g = world.tiles.ground(p);
    return sea ? g === "river" || g === "bridge" : g !== "river";
  };
  if (!open(to)) return false;
  if (from === to) return true;
  const seen = new Set<number>([from]);
  const queue = [from];
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i],
      { x, z } = xy(p);
    for (const n of [
      x > 0 ? p - 1 : -1,
      x + 1 < world.width ? p + 1 : -1,
      z > 0 ? p - STRIDE : -1,
      p + STRIDE,
    ])
      if (n >= 0 && n < world.tiles.length && !seen.has(n) && open(n)) {
        if (n === to) return true;
        seen.add(n);
        queue.push(n);
      }
  }
  return false;
}

test("a route exists exactly when the terrain joins the cells, on islands and on shores", () => {
  for (const template of ["Trade Wind Isles", "Tidal Coast"]) {
    const world = makeWorld(5, template, 384);
    const cells: number[] = [];
    for (let i = 0; i < 40; i++) {
      const x = 7 + ((i * 97) % 370),
        z = 7 + ((i * 59) % 370);
      cells.push(cell(x, z));
    }
    for (const sea of [false, true])
      for (let i = 0; i + 1 < cells.length; i += 2) {
        const found = route(world, cells[i], cells[i + 1], { sea }) !== null;
        assert.equal(found, connected(world, cells[i], cells[i + 1], sea), `${template} ${sea} ${i}`);
      }
  }
});

test("a route to the cell you stand on is empty, and a search may start inside the blocked callback", () => {
  const world = makeWorld(5, "River Basin", 384);
  const [a, b] = [world.sites[0].at, world.sites[1].at];
  assert.deepEqual(route(world, a, a), []);
  const plain = route(world, a, b)!;
  let inner: number[] | null = null;
  const nested = route(world, a, b, { blocked: () => {
    inner ??= route(world, a, b);
    return false;
  } });
  assert.deepEqual(nested, plain);
  assert.deepEqual(inner, plain);
  assert.deepEqual(route(world, a, b), plain, "the shared memory is still sound afterwards");
});
