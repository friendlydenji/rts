import assert from "node:assert/strict";
import test from "node:test";
import { cardSlots } from "../web/core/card";

test("commands keep their cells and Cancel keeps V", () => {
  assert.deepEqual(cardSlots(["march", "build", "manage"]), [1, 0, 3]);
  const build = cardSlots([...Array(11).fill("buildkind"), "workforce", "cancel"]);
  assert.deepEqual(build.slice(0, 11), [...Array(11).keys()]);
  assert.deepEqual(build.slice(11), [-1, 11]);
});
