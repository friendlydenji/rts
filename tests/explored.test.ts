import test from "node:test";
import assert from "node:assert/strict";
import { Explored, loadExplored, saveExplored } from "../web/explored";
import { cell } from "../src/world";

test("a source reveals a diamond that matches the game's own sight rule", () => {
  const e = new Explored(64);
  assert.ok(e.mark([[cell(30, 30), 5]]));
  assert.equal(e.count, 2 * 5 * 5 + 2 * 5 + 1);
  assert.ok(e.seen[30 * 64 + 35] && e.seen[35 * 64 + 30]);
  assert.ok(!e.seen[30 * 64 + 36] && !e.seen[34 * 64 + 34]);
});

test("sight at the edge of the map is clipped, and seeing again changes nothing", () => {
  const e = new Explored(32);
  assert.ok(e.mark([[cell(0, 0), 4]]));
  const version = e.version;
  assert.equal(e.count, 15);
  assert.ok(!e.mark([[cell(0, 0), 4]]));
  assert.equal(e.version, version);
});

test("cells stay known after the sight moves away", () => {
  const e = new Explored(64);
  e.mark([[cell(10, 10), 3]]);
  const before = e.count;
  e.mark([[cell(40, 40), 3]]);
  assert.equal(e.count, before * 2);
  assert.ok(e.seen[10 * 64 + 10]);
});

test("encoding keeps every cell and rejects data for another map size", () => {
  const e = new Explored(50);
  e.mark([[cell(7, 9), 6], [cell(44, 40), 9]]);
  const copy = Explored.decode(50, e.encode())!;
  assert.deepEqual(copy.seen, e.seen);
  assert.equal(Explored.decode(60, e.encode()), undefined);
  assert.equal(Explored.decode(50, "not base64 !!"), undefined);
});

test("a saved chart comes back for the same game and not for a restarted one", () => {
  const store = new Map<string, string>();
  (globalThis as any).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  };
  const e = new Explored(40);
  e.mark([[cell(20, 20), 6]]);
  saveExplored(7, "A", 120, e);
  assert.equal(loadExplored(7, 40, "A", 130)?.count, e.count);
  assert.equal(loadExplored(7, 40, "A", 10), undefined, "time went backwards");
  assert.equal(loadExplored(7, 40, "B", 130), undefined, "another realm");
  assert.equal(loadExplored(8, 40, "A", 130), undefined, "another map");
  delete (globalThis as any).localStorage;
});

test("a rectangular chart clips to its own width and height", () => {
  const e = new Explored(40, 20);
  assert.equal(e.seen.length, 40 * 20);
  assert.ok(e.mark([[cell(39, 19), 4]]));
  assert.equal(e.count, 15);
  assert.ok(e.seen[19 * 40 + 39]);
  const copy = Explored.decode(40, e.encode(), 20)!;
  assert.deepEqual(copy.seen, e.seen);
  assert.equal(Explored.decode(20, e.encode(), 40)?.count, e.count, "same cell count, other shape, still decodes");
  assert.equal(Explored.decode(40, e.encode(), 21), undefined, "other cell count is rejected");
});

test("has() reads world cell indices, which use the fixed row length rather than the chart width", () => {
  const e = new Explored(40, 20);
  e.mark([[cell(10, 5), 2]]);
  assert.ok(e.has(cell(10, 5)) && e.has(cell(12, 5)) && e.has(cell(10, 3)));
  assert.ok(!e.has(cell(13, 5)) && !e.has(cell(10, 8)));
  assert.ok(!e.has(cell(45, 5)), "past the chart width");
  assert.ok(!e.has(cell(5, 25)), "past the chart height");
});

test("charts of two maps with the same seed and size are kept apart by template", () => {
  const store = new Map<string, string>();
  (globalThis as any).localStorage = {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
  };
  const e = new Explored(40, 20);
  e.mark([[cell(5, 5), 3]]);
  saveExplored(7, "A", 100, e, "River Basin");
  assert.equal(loadExplored(7, 40, "A", 110, 20, "River Basin")?.count, e.count);
  assert.equal(loadExplored(7, 40, "A", 110, 20, "Tidal Coast"), undefined);
  assert.equal(loadExplored(7, 40, "A", 110, 25, "River Basin"), undefined, "other height");
  delete (globalThis as any).localStorage;
});
