import type { Snapshot } from "../../src/sim";
import { dist } from "../../src/world";
import type { PickResult } from "../render/port";
import type { CellId, UnitId } from "./types";
import { canSelectParty } from "./selection";

type Realm = NonNullable<Snapshot["realm"]>;
type PickRealm = {
  parties: readonly (Pick<Realm["parties"][number], "id" | "kind"> & { insideTown?: CellId; fieldWorking?: boolean })[];
  civilians: readonly Pick<Realm["civilians"][number], "id">[];
  residentGroups: readonly Pick<Realm["residentGroups"][number], "id">[];
  contacts: readonly Pick<Realm["contacts"][number], "key" | "live">[];
};

export function townsAt(
  towns: readonly { at: CellId; region: readonly CellId[]; radius: number }[],
  ground: CellId | undefined,
): CellId[] {
  if (ground === undefined) return [];
  return towns
    .filter((town) => town.region.length ? town.region.includes(ground) : dist(town.at, ground) <= town.radius)
    .map((town) => town.at);
}

function ownIds(realm: PickRealm, box: boolean) {
  const ids = new Set<UnitId>();
  for (const party of realm.parties)
    if (canSelectParty(party, box))
      ids.add(party.id);
  for (const person of realm.civilians) ids.add("civil:" + person.id);
  for (const group of realm.residentGroups) ids.add(group.id);
  return ids;
}

export function primaryPick(pick: PickResult, realm?: PickRealm | null) {
  const { ground } = pick;
  if (ground === undefined) return undefined;
  const own = realm && ownIds(realm, false);
  const unit = pick.units.find(({ id }) => own?.has(id))?.id;
  return { ground, unit, town: unit === undefined ? pick.towns[0] : undefined };
}

export function secondaryPick(pick: PickResult, realm?: PickRealm | null) {
  const visible = new Set(realm?.contacts.filter((contact) => contact.live).map(({ key }) => key));
  return { ground: pick.ground, enemy: pick.units.find(({ id }) => visible.has(id))?.id };
}

export function boxUnits(pick: PickResult, realm?: PickRealm | null): UnitId[] {
  if (!realm) return [];
  const own = ownIds(realm, true);
  const ids = pick.units.filter(({ id }) => own.has(id)).map(({ id }) => id);
  // As in most RTS games, a box that catches troops takes only the troops.
  const troops = new Set(realm.parties.filter(party => party.kind === "Army" || party.kind === "Vessel").map(party => party.id));
  const armed = ids.filter(id => troops.has(id));
  return armed.length ? armed : ids;
}

export function selectUnits(previous: readonly UnitId[], picked: readonly UnitId[], shift: boolean) {
  const selected = new Set(shift ? previous : []);
  for (const id of picked) {
    if (shift && selected.has(id)) selected.delete(id);
    else selected.add(id);
  }
  return [...selected].slice(0, 150);
}
