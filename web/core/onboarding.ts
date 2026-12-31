import { buildingCost } from "../../src/settlement";
import type { Action, Snapshot } from "../../src/sim";
import type { Job } from "../../src/world";

type Realm = NonNullable<Snapshot["realm"]>;
type Work = Pick<Realm["works"][number], "kind" | "end" | "cells" | "progress">;
type Workforce = Realm["workforce"];

export const adultsIn = (workforce: Workforce, job: Job) =>
  workforce.find(row => row.job === job)?.adults ?? 0;

const starterJobs = [
  ["Water carrier", 4], ["Forager", 4], ["Woodcutter", 3], ["Mason", 2], ["Builder", 2],
] as const satisfies readonly (readonly [Job, number])[];

export function starterOrders(realm: Pick<Realm, "town" | "workforce">): Action[] {
  let idle = adultsIn(realm.workforce, "Idle");
  const jobs = starterJobs.map(([job, target]) => ({
    job, assigned: adultsIn(realm.workforce, job), target, count: 0,
  }));
  // Fill missing professions before adding extra workers to any one job.
  for (const entry of jobs) {
    if (entry.assigned || idle === 0) continue;
    entry.count++;
    idle--;
  }
  for (const entry of jobs) {
    const extra = Math.min(idle, Math.max(0, entry.target - entry.assigned - entry.count));
    entry.count += extra;
    idle -= extra;
  }
  return jobs.filter(entry => entry.count > 0).map(({ job, count }) => ({
    op: "assign", from: "Idle", to: job, n: count, town: realm.town,
  }));
}

export function firstSteps({ stock, workforce, works }: Realm) {
  const granary = works.find(work => work.kind === "Granary");
  return [
    { label: "Gather food and water", done: stock.food > 0 && stock.water > 0 &&
      adultsIn(workforce, "Forager") > 0 && adultsIn(workforce, "Water carrier") > 0 },
    { label: "Gather wood and stone", done: (stock.wood > 0 && stock.stone > 0 &&
      adultsIn(workforce, "Woodcutter") > 0 && adultsIn(workforce, "Mason") > 0) ||
      (granary?.progress ?? 0) > 0 },
    { label: "Assign a builder", done: adultsIn(workforce, "Builder") > 0 },
    { label: "Build a granary", done: granary?.progress === 1 },
  ];
}

export function constructionStatus(
  work: Work,
  realm?: { stock: Pick<Realm["stock"], "wood" | "stone">; workforce: Workforce },
) {
  const percent = Math.floor(work.progress * 100);
  const problems: string[] = [];
  if (percent === 100) return { percent, text: "Complete", blocked: false };
  if (realm) {
    if (!adultsIn(realm.workforce, "Builder")) problems.push("No builders assigned");
    const [wood, stone] = buildingCost(work);
    const missing = [];
    if (wood && realm.stock.wood <= 0) missing.push("wood");
    if (stone && realm.stock.stone <= 0) missing.push("stone");
    if (missing.length) {
      const gathering = missing.every(good => adultsIn(realm.workforce, good === "wood" ? "Woodcutter" : "Mason"));
      problems.push("Out of " + missing.join(" and ") + (gathering ? " · workers are fetching it" : ""));
    }
  }
  return {
    percent,
    text: problems.join(" · ") || (work.progress > 0 ? "In progress" : realm ? "Waiting for builders to reach the site" : "Queued"),
    blocked: problems.length > 0,
  };
}
