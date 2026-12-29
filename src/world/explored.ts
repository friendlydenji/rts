import { xy } from "./model";

export type Area = { x0: number; z0: number; x1: number; z1: number };
const TILE = 64;

/** Cells the realm has seen at some point. They stay known after the units leave. */
export class Explored {
  /** One byte per cell, 255 once seen. */
  readonly seen: Uint8Array;
  /** Grows whenever new cells are added, so drawings can tell when to redo. */
  version = 0;
  private total = 0;
  /** Square tiles holding any seen cell, and those that gained one since the last redraw. */
  private readonly touched = new Set<number>();
  private readonly fresh = new Set<number>();

  constructor(
    readonly width: number,
    readonly height: number = width,
  ) {
    this.seen = new Uint8Array(width * height);
  }

  /** Edge length of a square chart. Rectangular charts use width and height. */
  get size() {
    return this.width;
  }

  /** Whether a world cell index (row length STRIDE) has been seen. */
  has(at: number) {
    const { x, z } = xy(at);
    return x >= 0 && z >= 0 && x < this.width && z < this.height && this.seen[z * this.width + x] > 0;
  }

  private note(x: number, z: number) {
    const id = Math.floor(z / TILE) * Math.ceil(this.width / TILE) + Math.floor(x / TILE);
    this.touched.add(id);
    this.fresh.add(id);
  }

  private areas(ids: Iterable<number>): Area[] {
    const columns = Math.ceil(this.width / TILE);
    return [...ids].map((id) => {
      const x0 = (id % columns) * TILE, z0 = Math.floor(id / columns) * TILE;
      return { x0, z0, x1: Math.min(this.width, x0 + TILE) - 1, z1: Math.min(this.height, z0 + TILE) - 1 };
    });
  }

  /** Every part of the chart that holds something known. */
  knownAreas() {
    return this.areas(this.touched);
  }

  /** The parts that gained cells since the last call, so drawings can redo only those. */
  takeFresh() {
    const areas = this.areas(this.fresh);
    this.fresh.clear();
    return areas;
  }

  /** Add what the realm sees right now: diamonds of the given radius around each source. */
  mark(sight: readonly (readonly [number, number])[]) {
    const { width, height } = this;
    let added = 0;
    for (const [at, radius] of sight) {
      const { x, z } = xy(at);
      for (
        let j = Math.max(0, z - radius);
        j <= Math.min(height - 1, z + radius);
        j++
      ) {
        const span = radius - Math.abs(j - z),
          from = j * width + Math.max(0, x - span),
          to = j * width + Math.min(width - 1, x + span);
        for (let i = from; i <= to; i++)
          if (!this.seen[i]) {
            this.seen[i] = 255;
            added++;
            this.note(i - j * width, j);
          }
      }
    }
    this.total += added;
    if (added) this.version++;
    return added > 0;
  }

  /** Add the set pixels of a bounded rectangular mask. Used by the client terrain chart. */
  markMask(x0: number, z0: number, width: number, mask: Uint8Array) {
    let added = 0;
    for (let j = 0; j < mask.length / width; j++) {
      const z = z0 + j;
      if (z < 0 || z >= this.height) continue;
      for (let i = 0; i < width; i++) {
        const x = x0 + i, at = z * this.width + x;
        if (x < 0 || x >= this.width || !mask[j * width + i] || this.seen[at]) continue;
        this.seen[at] = 255;
        this.note(x, z);
        added++;
      }
    }
    this.total += added;
    if (added) this.version++;
  }

  /** Kept as a running total: the chart reads it often, and large maps have millions of cells. */
  get count() {
    return this.total;
  }

  /** Eight cells to a byte, as text, small enough for local storage. */
  encode() {
    const bytes = new Uint8Array(Math.ceil(this.seen.length / 8));
    for (let i = 0; i < this.seen.length; i++)
      if (this.seen[i]) bytes[i >> 3] |= 1 << (i & 7);
    let text = "";
    for (let i = 0; i < bytes.length; i += 8192)
      text += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return btoa(text);
  }

  static decode(width: number, text: string, height = width) {
    try {
      const raw = atob(text);
      if (raw.length !== Math.ceil((width * height) / 8)) return undefined;
      const explored = new Explored(width, height);
      for (let i = 0; i < width * height; i++)
        if (raw.charCodeAt(i >> 3) & (1 << (i & 7))) {
          explored.seen[i] = 255;
          explored.total++;
          explored.note(i % width, Math.floor(i / width));
        }
      explored.version = 1;
      return explored;
    } catch {
      return undefined;
    }
  }
}
