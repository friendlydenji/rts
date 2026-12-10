// The server moves a formation along its path once per second, several tiles
// at a time. The browser therefore never sees the tiles in between. A Glide
// replays them: it walks along the tiles the server just reported at a steady
// speed, so the figure slides instead of jumping. It lags the server by about
// one tick, which is the usual price of interpolating between snapshots.

export type Pt = { x: number; z: number };

/** Seconds the glide takes to cover one snapshot's worth of travel. A little
 * above the 1 s tick, so a late snapshot does not make the figure stop. */
export const GLIDE_SECONDS = 1.15;
const TURN_RATE = 12;

/** Tiles the formation passed between two snapshots, in order, ending at `at`.
 * `[]` when it did not move, `[at]` when the route is unknown (re-routed). */
export function traveled(
  previousAt: number,
  previousPath: readonly number[],
  at: number,
): number[] {
  if (at === previousAt) return [];
  const i = previousPath.indexOf(at);
  return i >= 0 ? previousPath.slice(0, i + 1) : [at];
}

const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

export class Glide {
  x: number;
  z: number;
  /** Rotation around the vertical axis, facing the direction of travel. */
  yaw = 0;
  /** Shift applied on top of the route, used to spread formations that share a tile. */
  ox = 0;
  oz = 0;
  private heading = 0;
  private toX = 0;
  private toZ = 0;
  private queue: Pt[] = [];
  private speed = 0;

  constructor(at: Pt, offset: Pt = { x: 0, z: 0 }) {
    this.x = at.x;
    this.z = at.z;
    this.ox = this.toX = offset.x;
    this.oz = this.toZ = offset.z;
  }

  /** Length of the route still to walk. */
  remaining() {
    let length = 0,
      x = this.x,
      z = this.z;
    for (const p of this.queue) {
      length += Math.hypot(p.x - x, p.z - z);
      x = p.x;
      z = p.z;
    }
    return length;
  }

  get moving() {
    return this.queue.length > 0;
  }

  /** Tiles per second while walking the queue, 0 when standing. */
  get velocity() {
    return this.speed;
  }

  /** Queue the tiles of a new snapshot and pick the speed that finishes them
   * in `GLIDE_SECONDS`, including whatever is left from the last snapshot. */
  push(points: readonly Pt[], seconds = GLIDE_SECONDS) {
    if (!points.length) return;
    this.queue.push(...points);
    this.speed = this.remaining() / seconds;
  }

  setOffset(x: number, z: number) {
    this.toX = x;
    this.toZ = z;
  }

  /** Jump to the end of the route (tab was hidden, time was fast-forwarded). */
  finish() {
    const last = this.queue.at(-1);
    if (last) {
      this.x = last.x;
      this.z = last.z;
    }
    this.queue = [];
    this.speed = 0;
    this.ox = this.toX;
    this.oz = this.toZ;
  }

  /** Jump to a place without animating. */
  place(at: Pt) {
    this.queue = [];
    this.speed = 0;
    this.x = at.x;
    this.z = at.z;
  }

  /** Advance by `dt` seconds. Returns true if anything on screen changed. */
  step(dt: number) {
    let changed = false;
    let reach = this.speed * dt;
    while (reach > 0 && this.queue.length) {
      const next = this.queue[0],
        dx = next.x - this.x,
        dz = next.z - this.z,
        length = Math.hypot(dx, dz);
      if (length > 1e-6) this.heading = Math.atan2(dx, dz);
      if (length <= reach + 1e-9) {
        this.x = next.x;
        this.z = next.z;
        this.queue.shift();
        reach -= length;
      } else {
        this.x += (dx / length) * reach;
        this.z += (dz / length) * reach;
        reach = 0;
      }
      changed = true;
    }
    if (!this.queue.length) this.speed = 0;
    const ease = 1 - Math.exp(-TURN_RATE * dt),
      turn = wrap(this.heading - this.yaw);
    if (Math.abs(turn) > 1e-3) {
      this.yaw = wrap(this.yaw + turn * ease);
      changed = true;
    }
    const sx = this.toX - this.ox,
      sz = this.toZ - this.oz;
    if (Math.abs(sx) + Math.abs(sz) > 1e-3) {
      this.ox += sx * ease;
      this.oz += sz * ease;
      changed = true;
    }
    return changed;
  }
}
