import assert from "node:assert/strict";
import test from "node:test";
import { qualityFromParam } from "../web/core/quality";

test("only quality=low selects reduced render settings", () => {
  assert.equal(qualityFromParam("low"), "low");
  for (const value of [null, "", "high", "LOW", "fast"])
    assert.equal(qualityFromParam(value), "high");
});
