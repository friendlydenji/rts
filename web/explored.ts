import { xy } from "../src/world";

/** Cells the realm has seen at some point. They stay known after the units leave. */
export class Explored {
  /** One byte per cell, 255 once seen. */
  readonly seen: Uint8Array;
  /** Grows whenever new cells are added, so drawings can tell when to redo. */
  version = 0;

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
    return x < this.width && z < this.height && this.seen[z * this.width + x] > 0;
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
          }
      }
    }
    if (added) this.version++;
    return added > 0;
  }

  get count() {
    let n = 0;
    for (const v of this.seen) if (v) n++;
    return n;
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
        if (raw.charCodeAt(i >> 3) & (1 << (i & 7))) explored.seen[i] = 255;
      explored.version = 1;
      return explored;
    } catch {
      return undefined;
    }
  }
}

type Saved = { time: number; cells: string };
// The tag (template name) keeps two maps with the same seed and size apart.
const keyFor = (
  seed: number,
  width: number,
  height: number,
  realm: string,
  tag: string,
) => `marchwater:explored:${seed}:${tag}:${width}x${height}:${realm}`;

/** Restore what this browser remembers of a game, unless the game has started over. */
export function loadExplored(
  seed: number,
  width: number,
  realm: string,
  time: number,
  height = width,
  tag = "",
) {
  try {
    const raw = localStorage.getItem(keyFor(seed, width, height, realm, tag));
    if (!raw) return undefined;
    const saved = JSON.parse(raw) as Saved;
    // Time running backwards means a new game with the same map.
    if (typeof saved.time !== "number" || saved.time > time + 5) return undefined;
    return Explored.decode(width, saved.cells, height);
  } catch {
    return undefined;
  }
}

export function saveExplored(
  seed: number,
  realm: string,
  time: number,
  explored: Explored,
  tag = "",
) {
  try {
    const saved: Saved = { time, cells: explored.encode() };
    localStorage.setItem(
      keyFor(seed, explored.width, explored.height, realm, tag),
      JSON.stringify(saved),
    );
  } catch {
    // Storage may be full or blocked; the chart then lasts for this visit only.
  }
}
