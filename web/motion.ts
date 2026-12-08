export type Point = { x: number; y: number; z: number };

/** A polyline that can be sampled by the fraction of its length already walked. */
export class Track {
  readonly length: number;
  private readonly cumulative: number[] = [0];
  constructor(private readonly points: readonly Point[]) {
    let total = 0;
    for (let i = 1; i < points.length; i++) {
      const a = points[i - 1],
        b = points[i];
      total += Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
      this.cumulative.push(total);
    }
    this.length = total;
  }
  /** Writes the position after `fraction` (0 to 1) of the length into `out`. */
  at<T extends Point>(fraction: number, out: T): T {
    const points = this.points,
      last = points[points.length - 1];
    if (!points.length) return out;
    if (fraction >= 1 || this.length === 0 || points.length === 1) {
      out.x = last.x;
      out.y = last.y;
      out.z = last.z;
      return out;
    }
    const want = Math.max(0, fraction) * this.length;
    let i = 1;
    while (i < points.length - 1 && this.cumulative[i] < want) i++;
    const a = points[i - 1],
      b = points[i],
      span = this.cumulative[i] - this.cumulative[i - 1],
      k = span > 0 ? (want - this.cumulative[i - 1]) / span : 1;
    out.x = a.x + (b.x - a.x) * k;
    out.y = a.y + (b.y - a.y) * k;
    out.z = a.z + (b.z - a.z) * k;
    return out;
  }
}

/**
 * The cells a party walked between two snapshots. `before` is where it stood and
 * `ahead` the path it still had to walk; `now` is where it stands in the new
 * snapshot. Returns undefined when `now` is not on that path (a new order, a
 * boarding), so the caller can fall back to a straight line or a jump.
 */
export function walked(
  before: number,
  ahead: readonly number[],
  now: number,
): number[] | undefined {
  if (before === now) return undefined;
  const i = ahead.indexOf(now);
  return i < 0 ? undefined : [before, ...ahead.slice(0, i + 1)];
}

/** How long a move takes to show: the gap between the last two changes. */
export function glideDuration(since: number | undefined, now: number) {
  if (since === undefined) return 1000;
  return Math.min(1200, Math.max(300, now - since));
}
