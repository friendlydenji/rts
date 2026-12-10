import assert from "node:assert/strict";
import test from "node:test";
import { cell } from "../src/world";
import { boxUnits, primaryPick, secondaryPick, selectUnits, townsAt } from "../web/core/pick";
import { RecordingPort } from "../web/render/recording";

const home = cell(10, 10);
const field = cell(15, 10);
const realm = {
  parties: [
    { id: "company", kind: "Army" as const },
    { id: "garrison", kind: "Army" as const, insideTown: home },
    { id: "settlers", kind: "Civilians" as const, insideTown: home },
  ],
  civilians: [{ id: "worker" }],
  contacts: [{ key: "stale", live: false }, { key: "enemy", live: true }],
  residentGroups: [{ id: "residents" }],
};
const cursor = [420, 190] as const;
const units = (...ids: string[]) => ids.map((id) => ({ id }));

test("primary picking prefers the nearest eligible own unit over a town", () => {
  const port = new RecordingPort();
  port.pickResult = { ground: home, towns: [home], units: units("enemy", "garrison", "company", "civil:worker") };
  assert.deepEqual(primaryPick(port.pick(...cursor), realm), { ground: home, unit: "company", town: undefined });
  assert.deepEqual(port.calls, [["pick", ...cursor]]);
});

test("secondary picking ignores own units and stale sightings", () => {
  const port = new RecordingPort();
  port.pickResult = { ground: field, towns: [], units: units("company", "stale", "enemy") };
  assert.deepEqual(secondaryPick(port.pick(...cursor), realm), { ground: field, enemy: "enemy" });
  port.pickResult = { ground: field, towns: [], units: units("stale") };
  assert.deepEqual(secondaryPick(port.pick(...cursor), realm), { ground: field, enemy: undefined });
});

test("primary picking distinguishes a town, open ground and a click off the map", () => {
  const port = new RecordingPort();
  const towns = [{ at: home, region: [], radius: 3 }];
  const nearHome = cell(11, 10);
  port.pickResult = { ground: nearHome, towns: townsAt(towns, nearHome), units: units("enemy") };
  assert.deepEqual(primaryPick(port.pick(...cursor), realm), { ground: nearHome, unit: undefined, town: home });
  port.pickResult = { ground: field, towns: townsAt(towns, field), units: [] };
  assert.deepEqual(primaryPick(port.pick(...cursor), realm), { ground: field, unit: undefined, town: undefined });
  port.pickResult = { towns: [], units: units("company") };
  assert.equal(primaryPick(port.pick(...cursor), realm), undefined);
  assert.deepEqual(townsAt([{ ...towns[0], region: [field] }], nearHome), []);
});

test("shift-click adds or toggles a unit and box selection retains eligible residents", () => {
  const port = new RecordingPort();
  const shiftClick = (old: string[], id: string) => {
    port.pickResult = { ground: home, units: units(id), towns: [home] };
    const pick = primaryPick(port.pick(...cursor), realm);
    return selectUnits(old, pick?.unit ? [pick.unit] : [], true);
  };
  assert.deepEqual(shiftClick(["company"], "civil:worker"), ["company", "civil:worker"]);
  assert.deepEqual(shiftClick(["company", "civil:worker"], "company"), ["civil:worker"]);
  port.pickResult = { towns: [home], units: units("company", "garrison", "settlers", "residents", "enemy") };
  assert.deepEqual(boxUnits(port.pick(...cursor), realm), ["company", "settlers", "residents"]);
});
