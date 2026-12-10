import assert from "node:assert/strict";
import test from "node:test";
import { deriveSelection, ownUnitTargets } from "../web/core/selection";

const realm = {
  parties: [
    { id: "army", at: 20, path: [21, 22], kind: "Army" as const },
    { id: "garrison", at: 4, path: [], kind: "Army" as const, insideTown: 4 },
    { id: "settlers", at: 5, path: [6], kind: "Civilians" as const, insideTown: 4 },
  ],
  civilians: [{ id: "worker", at: 12 }],
  residentGroups: [{ id: "residents:4:13", at: 13 }],
};

test("selection includes mobile parties, visible civilians and resident groups in input order", () => {
  const units = ["civil:worker", "garrison", "army", "unknown", "residents:4:13", "settlers"];
  const view = deriveSelection(realm, { units, town: 4, destination: 22 }, (id) => id === "army");
  assert.deepEqual(view.units.map((target) => target.id), ["civil:worker", "army", "residents:4:13", "settlers"]);
  assert.deepEqual(view.units[1], { id: "army", at: 20, path: [21, 22], followsPose: true });
  assert.equal(view.town, 4);
  assert.equal(view.destination, 22);
  assert.deepEqual(ownUnitTargets(realm, false).map((target) => target.id), ["army", "civil:worker"]);
});

test("moving rings stay attached without a rebuild until the route changes", () => {
  const selection = { units: ["army", "civil:worker"] };
  const key = (input: Parameters<typeof deriveSelection>[0]) => deriveSelection(input, selection, (id) => id === "army").key;
  const [army, ...rest] = realm.parties;
  assert.equal(key(realm), key({ ...realm, parties: [{ ...army, at: 21 }, ...rest] }));
  assert.notEqual(key(realm), key({ ...realm, parties: [{ ...army, path: [22] }, ...rest] }));
  assert.notEqual(key(realm), key({ ...realm, civilians: [{ id: "worker", at: 13 }] }));
});
