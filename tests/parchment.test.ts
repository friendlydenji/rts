import test from "node:test";
import assert from "node:assert/strict";
import { soften } from "../web/parchment";

test("softening keeps a fully known map known and a fully unknown map unknown", () => {
  const size = 20;
  assert.ok(soften(new Uint8Array(size * size).fill(255), size).every((v) => Math.abs(v - 1) < 1e-6));
  assert.ok(soften(new Uint8Array(size * size), size).every((v) => v === 0));
});

test("softening fades the edge of a known patch without moving it", () => {
  const size = 40,
    seen = new Uint8Array(size * size);
  for (let z = 10; z < 30; z++) for (let x = 10; x < 30; x++) seen[z * size + x] = 255;
  const field = soften(seen, size);
  assert.ok(field[20 * size + 20] > 0.99, "inside stays known");
  assert.ok(field[20 * size + 2] < 0.01, "far outside stays unknown");
  const edge = field[20 * size + 10];
  assert.ok(edge > 0.2 && edge < 0.8, `edge is partial, got ${edge}`);
  // Symmetric in both directions.
  assert.ok(Math.abs(field[20 * size + 9] - field[20 * size + 30]) < 1e-6);
  assert.ok(Math.abs(field[9 * size + 20] - field[30 * size + 20]) < 1e-6);
});


test("softening keeps known and unknown rows distinct on a rectangular chart", () => {
  const width = 6, height = 20;
  const seen = new Uint8Array(width * height);
  seen.fill(255, width * 10);
  const field = soften(seen, width, height);
  assert.equal(field.length, width * height);
  assert.equal(field[width - 1], 0);
  assert.equal(field.at(-1), 1);
  assert.ok(field[10 * width] > 0.5);
  assert.equal(field[10 * width], field[11 * width - 1]);
});
