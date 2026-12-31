/** Fixed 4×3 command card: a command keeps its cell, so its key never moves. */
export const CARD_KEYS = ["Q", "W", "E", "R", "A", "S", "D", "F", "Z", "X", "C", "V"] as const;

const HOME: Record<string, number> = {
  build: 0, camp: 0, march: 1, formation: 2, manage: 3,
  stance: 4, load: 4, cargo: 5, unload: 5, found: 6, split: 6, land: 6, settle: 6, scout: 7,
  command: 8, release: 8, workforce: 9, destination: 10, customize: 10, arrival: 10, cancel: 11,
};

/** The cell for each command, in order; -1 when the card is full. */
export function cardSlots(actions: readonly string[]) {
  const taken = new Set<number>();
  let shape = 4, building = 0;
  // Reserve Cancel first so nothing else can push it off V.
  if (actions.includes("cancel")) taken.add(11);
  return actions.map(action => {
    if (action === "cancel") return 11;
    let slot = action === "shape" ? shape++ : action === "buildkind" ? building++ : HOME[action] ?? 0;
    if (taken.has(slot)) slot = CARD_KEYS.findIndex((_, i) => !taken.has(i));
    if (slot >= 0) taken.add(slot);
    return slot;
  });
}
