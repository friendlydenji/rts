import { Explored } from "../src/world/explored";
export { Explored };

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
