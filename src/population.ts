export const ADULT_AGE = 20;
export const DECLINE_AGE = 60;
export const WARNING_AGE = 80;
export const DEATH_AGE = 85;

export function ageStrength(age: number) {
  if (age < ADULT_AGE || age >= DEATH_AGE) return 0;
  return 1 - Math.max(0, Math.min(age, WARNING_AGE) - DECLINE_AGE) * 0.02;
}

export function rationFactor(age: number) {
  return age < ADULT_AGE ? 0.5 : ageStrength(age);
}

export type Cohort = { readonly born: number };
type Member = { cohort: Cohort };

export function cohortCounts<T extends Member>(members: readonly T[]) {
  const counts = new Map<Cohort, number>();
  for (const { cohort } of members)
    counts.set(cohort, (counts.get(cohort) ?? 0) + 1);
  return counts;
}

// Largest-remainder apportionment keeps the headcount exact while sampling ages proportionally.
export function proportional<T extends Member>(
  pool: readonly T[],
  size: number,
): T[] {
  if (size >= pool.length) return [...pool];
  const buckets = new Map<Cohort, T[]>();
  for (const member of pool) {
    const bucket = buckets.get(member.cohort);
    if (bucket) bucket.push(member);
    else buckets.set(member.cohort, [member]);
  }
  const counts = new Map([...buckets].map(([cohort, members]) => [cohort, members.length]));
  return cohortQuotas(counts, size, pool.length).flatMap(({cohort, allocated}) =>
    buckets.get(cohort)!.slice(0, allocated),
  );
}

export function proportionalSurvivors<T extends Member>(pool: readonly T[], losses: number): T[] {
  if (losses >= pool.length) return [];
  const quotas = new Map(cohortQuotas(cohortCounts(pool), losses, pool.length)
    .map(({cohort, allocated}) => [cohort, allocated]));
  return pool.filter(({cohort}) => {
    const remaining = quotas.get(cohort) ?? 0;
    if (!remaining) return true;
    quotas.set(cohort, remaining - 1);
    return false;
  });
}

function cohortQuotas(counts: ReadonlyMap<Cohort, number>, size: number, total: number) {
  const quotas = [...counts].map(([cohort, count]) => {
    const quota = count * size / total;
    return { cohort, allocated: Math.floor(quota), remainder: quota % 1 };
  });
  let remaining = size - quotas.reduce((sum, row) => sum + row.allocated, 0);
  quotas.sort((a, b) => b.remainder - a.remainder);
  for (const quota of quotas) {
    if (!remaining) break;
    quota.allocated++;
    remaining--;
  }
  return quotas;
}
