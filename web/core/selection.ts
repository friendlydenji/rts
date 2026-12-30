import type { Snapshot } from "../../src/sim";
import type { CellId, UnitId } from "./types";

type Realm = NonNullable<Snapshot["realm"]>;
type Party = Pick<Realm["parties"][number], "id" | "at" | "path" | "kind"> & {
  insideTown?: CellId;
  fieldWorking?: boolean;
};
type Units = {
  parties: readonly Party[];
  civilians: readonly Pick<Realm["civilians"][number], "id" | "at">[];
};

type Target = { id: UnitId; at: CellId; path?: readonly CellId[] };
type Selection = { units: readonly UnitId[]; town?: CellId; destination?: CellId };

export function canSelectParty(
  party: Pick<Party, "insideTown" | "kind" | "fieldWorking">, includeTownCivilians: boolean,
) {
  return party.insideTown === undefined || party.fieldWorking || (includeTownCivilians && party.kind === "Civilians");
}

export function ownUnitTargets(realm: Units, includeTownCivilians: boolean): Target[] {
  return [
    ...realm.parties
      .filter((party) => canSelectParty(party, includeTownCivilians))
      .map(({ id, at, path }) => ({ id, at, path })),
    ...realm.civilians.map(({ id, at }) => ({ id: "civil:" + id, at })),
  ];
}

export function deriveSelection(
  realm: (Units & { residentGroups: readonly Pick<Realm["residentGroups"][number], "id" | "at">[] }) | null | undefined,
  selection: Selection,
  followsPose: (id: UnitId) => boolean,
) {
  const byId = new Map<UnitId, Target>();
  if (realm) {
    for (const target of ownUnitTargets(realm, true)) byId.set(target.id, target);
    for (const target of realm.residentGroups) byId.set(target.id, target);
  }
  const units = selection.units.flatMap((id) => {
    const target = byId.get(id);
    return target ? [{ ...target, followsPose: followsPose(id) }] : [];
  });
  const { town, destination } = selection;
  return {
    units, town, destination,
    key: JSON.stringify([town, destination, units.map(({ id, at, path, followsPose }) =>
      [id, followsPose ? null : at, path],
    )]),
  };
}
