import assert from "node:assert/strict";
import { test } from "node:test";
import { cell } from "../src/world";
import { Explored } from "../src/world/explored";
import { closeSurveyGaps, SurveyCoverage } from "../web/core/survey";

test("visual survey fills bounded thin strips but not broad or open gaps", () => {
  const width = 40, height = 12, source = new Uint8Array(width * height);
  for (let z = 0; z < height; z++) for (const x of [2, 6, 25, 29]) source[z * width + x] = 255;
  const closed = closeSurveyGaps(source, width, height, 5);
  assert.equal(closed[5 * width + 4], 255);
  assert.equal(closed[5 * width + 27], 255);
  assert.equal(closed[5 * width + 15], 0);
  assert.equal(closed[5 * width + 0], 0);
  assert.equal(source[5 * width + 4], 0);
});

test("incremental terrain coverage joins strips across patch boundaries without adding actual discovery", () => {
  const actual = new Explored(160, 100), incremental = new SurveyCoverage(actual);
  actual.mark([[cell(55, 50), 6]]);
  incremental.update();
  const gap = cell(65, 50);
  assert.equal(incremental.mask.has(gap), false);
  actual.mark([[cell(75, 50), 6]]);
  incremental.update();
  assert.equal(incremental.mask.has(gap), true);
  assert.equal(actual.has(gap), false);
  assert.equal(incremental.mask.has(cell(65, 20)), false);
  const restored = new SurveyCoverage(actual);
  restored.update();
  assert.deepEqual(incremental.mask.seen, restored.mask.seen);
  assert.deepEqual(incremental.field, restored.field);
  assert.ok(incremental.field.some(value => value > 0 && value < 255), "continuous fog edge");
});
