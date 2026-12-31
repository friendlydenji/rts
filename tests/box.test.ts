import assert from "node:assert/strict";
import test from "node:test";
import { boxUnits } from "../web/core/pick";

test("a box takes only troops when it catches any", () => {
  const realm = { parties: [{ id: "a", kind: "Army" }, { id: "c", kind: "Civilians" }],
    civilians: [], residentGroups: [{ id: "r" }], towns: [] } as any;
  const box = (...ids: string[]) => boxUnits({ units: ids.map(id => ({ id })), towns: [] } as any, realm);
  assert.deepEqual(box("a", "c", "r"), ["a"]);
  assert.deepEqual(box("c", "r"), ["c", "r"]);
});
