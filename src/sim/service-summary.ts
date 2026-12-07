import { ADULT_AGE, WARNING_AGE, rationFactor, type Cohort } from "../population";
import type { Party, Person } from "./state";

function summarize(people: readonly Person[], year: number) {
  const cohorts = new Map<Cohort, number>();
  const types = new Set<string>();
  let adults = 0;
  let rations = 0;
  let nearDeath = 0;
  for (const person of people) {
    const age = year - person.cohort.born;
    cohorts.set(person.cohort, (cohorts.get(person.cohort) ?? 0) + 1);
    types.add(person.job);
    rations += rationFactor(age);
    if (age >= ADULT_AGE) adults++;
    if (age >= WARNING_AGE) nearDeath++;
  }
  return { cohorts, types: [...types], adults, rations, nearDeath };
}

const summaries = new WeakMap<Party, {
  people: readonly Person[];
  year: number;
  revision: number;
  data: ReturnType<typeof summarize>;
}>();

export function dropUnsuppliedMember(party: Party) {
  party.people.pop();
  party.rev = (party.rev ?? 0) + 1;
}

// A replacement array changes identity. In-place edits increment the party revision.
export function serviceSummary(party: Party, year: number) {
  const { people, rev = 0 } = party;
  const cached = summaries.get(party);
  if (cached?.year === year && cached.people === people && cached.revision === rev)
    return cached.data;
  const data = summarize(people, year);
  summaries.set(party, {people, year, revision: rev, data});
  return data;
}
