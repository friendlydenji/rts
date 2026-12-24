import { cellHp, land } from "../../settlement";
import { neighbors } from "../../world";
import type { GameState, Realm, Works } from "../state";

/** One thing the builders of a town can be working on, and where they stand to do it. */
export interface Job {
  work: Works;
  repair: boolean;
  at: number;
}

export const damaged = (work: Works) => Object.keys(work.damage ?? {}).length > 0;
export const destroyed = (work: Works, cell: number) => !work.cells?.includes(cell);

/** The cell to mend next, breaches first, with a place from which builders can reach it. */
export function mendTarget(game: GameState, work: Works) {
  const damage = work.damage ?? {};
  const cells = Object.keys(damage)
    .map(Number)
    .sort((a, b) => Number(destroyed(work, b)) - Number(destroyed(work, a)) || a - b);
  for (const cell of cells) {
    if (destroyed(work, cell)) return { cell, at: cell };
    const at = neighbors(cell).find((n) => !game.barriers.has(n) && land(game.world, n));
    if (at !== undefined) return { cell, at };
  }
  return undefined;
}

/** Unfinished works first, then damaged walls and gates the owner asked to repair. */
export function jobs(game: GameState, p: Realm): Job[] {
  const list: Job[] = [];
  for (const work of p.works)
    if (work.progress < 1) list.push({ work, repair: false, at: work.workerAt ?? work.at });
    else if (work.mend && damaged(work)) {
      const target = mendTarget(game, work);
      if (target) list.push({ work, repair: true, at: target.at });
    }
  return list;
}

/** Hit points of damage still to repair on a work, for the interface. */
export const damageOf = (work: Works) =>
  Object.values(work.damage ?? {}).reduce((sum, v) => sum + v, 0) / cellHp(work.kind);
