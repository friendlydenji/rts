import { STRIDE, TERRAINS, type Tiles, type World, xy } from "./model";

const RIVER = TERRAINS.indexOf("river"),
  BRIDGE = TERRAINS.indexOf("bridge");

/**
 * Working memory shared by every search so a long route does not allocate
 * two whole-map arrays. A cell counts as visited in this search only if its
 * stamp equals the current search number.
 */
const pool = {
  busy: false,
  search: 0,
  stamp: new Uint32Array(0),
  previous: new Int32Array(0),
  distance: new Uint32Array(0),
  at: new Int32Array(1024),
  walked: new Int32Array(1024),
  score: new Int32Array(1024),
};
function fit(length: number) {
  if (pool.stamp.length < length) {
    pool.stamp = new Uint32Array(length);
    pool.previous = new Int32Array(length);
    pool.distance = new Uint32Array(length);
    pool.search = 0;
  }
  if (pool.search === 0xffffffff) {
    pool.stamp.fill(0);
    pool.search = 0;
  }
  return ++pool.search;
}

/**
 * Connected regions of open terrain, one labeling per terrain array and
 * travel mode. Terrain never changes after generation and `blocked` only
 * closes cells, so two cells in different regions can never be joined by a
 * route, and a search toward such a cell can be refused without flooding the
 * map. Labels saturate at 65535 (cells of later regions share it), which can
 * only make a search run that did not need to, never refuse one that could
 * succeed. Label 0 marks cells that are not open.
 */
const regions = new WeakMap<Tiles, { land?: Uint16Array; sea?: Uint16Array }>();
function labels(w: World, sea: boolean) {
  const mine = regions.get(w.tiles) ?? {};
  regions.set(w.tiles, mine);
  const found = sea ? mine.sea : mine.land;
  if (found) return found;
  const { kind } = w.tiles,
    length = w.tiles.length,
    label = new Uint16Array(length),
    open = (p: number) =>
      sea ? kind[p] === RIVER || kind[p] === BRIDGE : kind[p] !== RIVER;
  const queue = new Int32Array(length);
  let next = 0;
  for (let z = 0; z * STRIDE < length; z++)
    for (let x = 0; x < w.width; x++) {
      const start = z * STRIDE + x;
      if (label[start] || !open(start)) continue;
      const id = Math.min(++next, 0xffff);
      let head = 0,
        tail = 0;
      queue[tail++] = start;
      label[start] = id;
      while (head < tail) {
        const p = queue[head++],
          px = p % STRIDE;
        const around = [
          px > 0 ? p - 1 : -1,
          px + 1 < w.width ? p + 1 : -1,
          p - STRIDE,
          p + STRIDE,
        ];
        for (const n of around)
          if (n >= 0 && n < length && !label[n] && open(n)) {
            label[n] = id;
            queue[tail++] = n;
          }
      }
    }
  if (sea) mine.sea = label;
  else mine.land = label;
  return label;
}
/** Whether any open cell next to `from` lies in the region of `to`. */
function joined(w: World, from: number, to: number, sea: boolean) {
  const label = labels(w, sea),
    want = label[to],
    x = from % STRIDE;
  return (
    (x > 0 && label[from - 1] === want) ||
    (x + 1 < w.width && label[from + 1] === want) ||
    (from >= STRIDE && label[from - STRIDE] === want) ||
    (from + STRIDE < w.tiles.length && label[from + STRIDE] === want)
  );
}

const AXIAL = 10;
const DIAGONAL = 14;
const DIRECTIONS = [
  [-1, 0], [1, 0], [0, -1], [0, 1],
  [-1, -1], [1, -1], [-1, 1], [1, 1],
];

function octile(dx: number, dz: number) {
  const diagonal = Math.min(dx, dz);
  return AXIAL * (Math.max(dx, dz) - diagonal) + DIAGONAL * diagonal;
}

// The two side cells must also be open at a diagonal crossing.
export function stepOpen(from: number, to: number, open: (at: number) => boolean) {
  if (!open(to)) return false;
  const dx = (to % STRIDE) - (from % STRIDE);
  const dz = Math.floor(to / STRIDE) - Math.floor(from / STRIDE);
  return !dx || !dz || (open(from + dx) && open(from + dz * STRIDE));
}

function straightRun(from: number, to: number, open: (at: number) => boolean) {
  let { x, z } = xy(from);
  const target = xy(to);
  const dx = Math.abs(target.x - x), dz = Math.abs(target.z - z);
  const sx = Math.sign(target.x - x), sz = Math.sign(target.z - z);
  let error = dx - dz;
  const path: number[] = [];
  while (from !== to) {
    const doubled = 2 * error;
    if (doubled > -dz) {
      error -= dz;
      x += sx;
    }
    if (doubled < dx) {
      error += dx;
      z += sz;
    }
    const next = z * STRIDE + x;
    if (!stepOpen(from, next, open)) return null;
    path.push(next);
    from = next;
  }
  return path;
}

function straighten(from: number, path: number[], open: (at: number) => boolean) {
  const result: number[] = [];
  for (let start = 0; start < path.length;) {
    let end = start, run = [path[start]];
    // Probe increasingly long runs without rescanning the entire remaining path at each turn.
    for (let span = 2; end < path.length - 1; span *= 2) {
      const candidate = Math.min(start + span - 1, path.length - 1);
      const straight = straightRun(from, path[candidate], open);
      if (!straight) break;
      end = candidate;
      run = straight;
    }
    for (const step of run) result.push(step);
    from = path[end];
    start = end + 1;
  }
  return result;
}

type RouteOptions = {
  sea?: boolean;
  blocked?: (at: number) => boolean;
  known?: (at: number) => boolean;
};

/** A* with octile distance. Paths contain every crossed cell, excluding the start. */
export function route(
  w: World,
  from: number,
  to: number,
  { sea = false, blocked, known }: RouteOptions = {},
): number[] | null {
  const length = w.tiles.length;
  const inside = (at: number) =>
    Number.isInteger(at) && at >= 0 && at < length && at % STRIDE < w.width;
  if (!inside(from) || !inside(to)) return null;
  const kind = w.tiles.kind;
  const ok = (p: number) =>
    (known !== undefined && !known(p)) ||
    (!blocked?.(p) &&
      (sea ? kind[p] === RIVER || kind[p] === BRIDGE : kind[p] !== RIVER));
  if (!ok(to)) return null;
  if (from === to) return [];
  const straight = straightRun(from, to, ok);
  if (straight) return straight;
  if (!known && !joined(w, from, to, sea)) return null;

  // A search started from inside `blocked` gets its own memory.
  const own = pool.busy;
  const mem = own
    ? {
        stamp: new Uint32Array(length),
        previous: new Int32Array(length),
        distance: new Uint32Array(length),
        search: 1,
        at: new Int32Array(1024),
        walked: new Int32Array(1024),
        score: new Int32Array(1024),
      }
    : pool;
  const search = own ? 1 : fit(length);
  if (!own) pool.busy = true;
  try {
    const { stamp, previous, distance } = mem;
    const tx = to % STRIDE,
      tz = (to / STRIDE) | 0;
    let size = 0;
    const less = (
      sa: number,
      wa: number,
      sb: number,
      wb: number,
    ) => sa < sb || (sa === sb && wa > wb);
    const push = (at: number, walked: number, score: number) => {
      if (size === mem.at.length) {
        for (const key of ["at", "walked", "score"] as const) {
          const grown = new Int32Array(size * 2);
          grown.set(mem[key]);
          mem[key] = grown;
        }
      }
      const { at: A, walked: W, score: S } = mem;
      let i = size++;
      while (i > 0) {
        const parent = (i - 1) >> 1;
        if (!less(score, walked, S[parent], W[parent])) break;
        A[i] = A[parent];
        W[i] = W[parent];
        S[i] = S[parent];
        i = parent;
      }
      A[i] = at;
      W[i] = walked;
      S[i] = score;
    };
    // Removes the best candidate; returns it through `top`.
    const top = { at: 0, walked: 0 };
    const pop = () => {
      const { at: A, walked: W, score: S } = mem;
      top.at = A[0];
      top.walked = W[0];
      size--;
      if (!size) return;
      const la = A[size],
        lw = W[size],
        ls = S[size];
      let i = 0;
      while (2 * i + 1 < size) {
        let child = 2 * i + 1;
        if (child + 1 < size && less(S[child + 1], W[child + 1], S[child], W[child]))
          child++;
        if (!less(S[child], W[child], ls, lw)) break;
        A[i] = A[child];
        W[i] = W[child];
        S[i] = S[child];
        i = child;
      }
      A[i] = la;
      W[i] = lw;
      S[i] = ls;
    };

    stamp[from] = search;
    distance[from] = 1;
    push(
      from,
      1,
      1 + octile(Math.abs((from % STRIDE) - tx), Math.abs(((from / STRIDE) | 0) - tz)),
    );
    while (size) {
      pop();
      const p = top.at;
      if (top.walked !== distance[p]) continue;
      if (p === to) {
        const path: number[] = [];
        for (let step = p; step !== from; step = previous[step]) path.push(step);
        return straighten(from, path.reverse(), ok);
      }
      const x = p % STRIDE, z = (p / STRIDE) | 0;
      for (const [dx, dz] of DIRECTIONS) {
        const nx = x + dx, nz = z + dz;
        if (nx < 0 || nx >= w.width || nz < 0) continue;
        const n = nz * STRIDE + nx;
        const walked = top.walked + (dx && dz ? DIAGONAL : AXIAL);
        if (
          n >= length ||
          (stamp[n] === search && distance[n] <= walked) ||
          !stepOpen(p, n, ok)
        )
          continue;
        previous[n] = p;
        stamp[n] = search;
        distance[n] = walked;
        push(n, walked, walked + octile(Math.abs(nx - tx), Math.abs(nz - tz)));
      }
    }
    return null;
  } finally {
    if (!own) pool.busy = false;
  }
}
