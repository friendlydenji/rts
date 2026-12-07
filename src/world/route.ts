import { SIZE, type World, dist, neighbors, xy } from "./model";
export function route(
  w: World,
  from: number,
  to: number,
  sea = false,
  blocked?: (at: number) => boolean,
): number[] | null {
  if (
    !Number.isInteger(to) ||
    to < 0 ||
    to >= w.tiles.length ||
    xy(to).x >= w.size
  )
    return null;
  const ok = (p: number) =>
    !blocked?.(p) &&
    (sea
      ? ["river", "bridge"].includes(w.tiles.ground(p))
      : w.tiles.ground(p) !== "river");
  if (!ok(to)) return null;
  const previous = new Int32Array(w.tiles.length);
  const distance = new Uint32Array(w.tiles.length);
  // Manhattan distance is a lower bound on traversable steps.
  type Candidate = { at: number; walked: number; score: number };
  const open: Candidate[] = [];
  const less = (a: Candidate, b: Candidate) =>
    a.score < b.score || (a.score === b.score && a.walked > b.walked);
  const push = (node: Candidate) => {
    let i = open.length;
    open.push(node);
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (!less(node, open[parent])) break;
      open[i] = open[parent];
      i = parent;
    }
    open[i] = node;
  };
  const pop = () => {
    const node = open[0],
      last = open.pop()!;
    if (!open.length) return node;
    let i = 0;
    while (2 * i + 1 < open.length) {
      let child = 2 * i + 1;
      if (child + 1 < open.length && less(open[child + 1], open[child]))
        child++;
      if (!less(open[child], last)) break;
      open[i] = open[child];
      i = child;
    }
    open[i] = last;
    return node;
  };
  distance[from] = 1;
  push({ at: from, walked: 1, score: dist(from, to) });
  while (open.length) {
    const node = pop(),
      p = node.at;
    if (node.walked !== distance[p]) continue;
    if (p === to) {
      const path: number[] = [];
      for (let step = p; step !== from; step = previous[step]) path.push(step);
      return path.reverse();
    }
    const walked = node.walked + 1;
    for (const n of neighbors(p)) {
      if (
        n >= w.tiles.length ||
        n % SIZE >= w.size ||
        !ok(n) ||
        (distance[n] && distance[n] <= walked)
      )
        continue;
      previous[n] = p;
      distance[n] = walked;
      push({ at: n, walked, score: walked + dist(n, to) });
    }
  }
  return null;
}
