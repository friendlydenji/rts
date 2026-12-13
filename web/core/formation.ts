// What a formation looks like on the map. The server only says how many people
// there are, which jobs they hold and what the convoy carries, so the browser
// chooses how many figures to draw and where they stand. Offsets are in model
// units: x to the right, z forward along the direction of travel, centred on 0.

export type Role = "swordsman" | "archer" | "rider" | "cart" | "villager";
export type Figure = { role: Role; x: number; z: number; load: number };

export type Troops = {
  kind: string;
  /** Unknown for sightings of enemy formations. */
  people?: number;
  /** Jobs present in the formation. Empty when not known. */
  types: readonly string[];
  carts?: number;
  /** 0 to 1: how full the convoy is. */
  load?: number;
};

export const MAX_FIGURES = 24;
export const PEOPLE_PER_FIGURE = 6;
/** Figures shown for an enemy formation whose size is not known. */
export const SIGHTED_FIGURES = 4;
export const MAX_CARTS = 3;

const ROLE: Record<string, Role> = {
  Infantry: "swordsman",
  Diver: "swordsman",
  Archer: "archer",
  Gunner: "archer",
  Cavalry: "rider",
  Scout: "rider",
};
// Mounted troops lead, archers follow at the back.
const ORDER: Role[] = ["rider", "swordsman", "archer"];

const FOOT = { dx: 1.1, dz: 1.2 };
const MOUNTED = { dx: 2.3, dz: 4.2 };
const CART = { dz: 7.4, guard: 2.6 };

const clamp = (n: number, low: number, high: number) =>
  Math.min(high, Math.max(low, n));

/** Whether a formation of this kind is drawn as a crowd of figures. */
export const isCrowd = (kind: string, civilians = false) =>
  kind === "Army" || kind === "Convoy" || (civilians && kind === "Civilians");

export function figureCount(people: number | undefined) {
  return people === undefined
    ? SIGHTED_FIGURES
    : clamp(Math.ceil(people / PEOPLE_PER_FIGURE), 1, MAX_FIGURES);
}

/** Split `n` figures among the roles present, mounted troops first. */
function split(n: number, types: readonly string[]) {
  const present = new Set<Role>(
    types.map((job) => ROLE[job]).filter((role): role is Role => !!role),
  );
  const roles = ORDER.filter((role) => present.has(role));
  if (!roles.length) roles.push("swordsman");
  const chosen = roles.slice(0, n),
    share = Math.floor(n / chosen.length),
    extra = n - share * chosen.length;
  return chosen.map((role, i) => ({ role, n: share + (i < extra ? 1 : 0) }));
}

function centred(figures: Figure[]) {
  if (!figures.length) return figures;
  const z = figures.map((f) => f.z),
    middle = (Math.min(...z) + Math.max(...z)) / 2;
  for (const f of figures) f.z -= middle;
  return figures;
}

export function layout(troops: Troops, civilians = false): Figure[] {
  if (civilians && troops.kind === "Civilians") {
    const count = clamp(Math.ceil((troops.people ?? 1) / 3), 1, 10);
    return centred(Array.from({ length: count }, (_, i) => ({
      role: "villager",
      x: (i % 3 - 1) * FOOT.dx + (i % 2) * 0.2,
      z: -Math.floor(i / 3) * FOOT.dz - (i % 3) * 0.24,
      load: 0,
    })));
  }
  if (troops.kind === "Convoy") return convoy(troops);
  if (troops.kind !== "Army") return [];
  const n = figureCount(troops.people),
    across = n >= 12 ? 4 : 3,
    figures: Figure[] = [];
  let z = 0;
  for (const group of split(n, troops.types)) {
    const step = group.role === "rider" ? MOUNTED : FOOT,
      width = group.role === "rider" ? Math.max(2, across - 1) : across;
    for (let i = 0; i < group.n; i += width) {
      const row = Math.min(width, group.n - i);
      for (let j = 0; j < row; j++)
        figures.push({
          role: group.role,
          x: (j - (row - 1) / 2) * step.dx,
          z,
          load: 0,
        });
      z -= step.dz;
    }
  }
  return centred(figures);
}

export function arrange(figures: Figure[], shape: "line" | "arc" | "column", width: number) {
  if (figures.length < 2) return figures;
  const across = shape === "column" ? 1 : Math.max(2, Math.floor(width / 0.7) + 1);
  const spacing = Math.min(3, Math.max(1.75, width / Math.min(across - 1 || 1, figures.length - 1) / 0.4));
  for (let row = 0; row * across < figures.length; row++) {
    const count = Math.min(across, figures.length - row * across);
    for (let col = 0; col < count; col++) {
      const figure = figures[row * across + col];
      const offset = col - (count - 1) / 2;
      figure.x = offset * spacing;
      figure.z = -row * 2.8 - (shape === "arc" && count > 2 ? Math.abs(offset / ((count - 1) / 2)) ** 2 * Math.max(1, count * .45) : 0);
    }
  }
  return centred(figures);
}

function convoy(troops: Troops): Figure[] {
  const carts = clamp(Math.round(troops.carts ?? 1), 1, MAX_CARTS),
    guards = clamp(Math.ceil((troops.people ?? 4) / 8), 1, 4),
    load = clamp(troops.load ?? 0, 0, 1),
    figures: Figure[] = [];
  for (let i = 0; i < carts; i++)
    figures.push({ role: "cart", x: 0, z: -i * CART.dz, load });
  const length = (carts - 1) * CART.dz;
  for (let i = 0; i < guards; i++)
    figures.push({
      role: "swordsman",
      x: (i % 2 ? 1 : -1) * CART.guard,
      z: -(length * (i + 0.5)) / guards,
      load: 0,
    });
  return centred(figures);
}

/** Fraction of the convoy's capacity in use, from its stock. */
export function convoyLoad(stock: Record<string, number>, capacity: number) {
  if (capacity <= 0) return 0;
  let used = 0;
  for (const [good, amount] of Object.entries(stock))
    if (good !== "carts") used += amount;
  return clamp(used / capacity, 0, 1);
}

/** Changes whenever the drawn figures would change. */
export function signature(figures: readonly Figure[]) {
  return figures
    .map((f) => `${f.role}${f.x.toFixed(1)},${f.z.toFixed(1)},${Math.round(f.load * 4)}`)
    .join(";");
}
