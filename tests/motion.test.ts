import test from "node:test";
import assert from "node:assert/strict";
import { Track, glideDuration, walked } from "../web/motion";

const p = (x: number, z = 0) => ({ x, y: 0, z });

test("a track is sampled by the fraction of its length", () => {
  const track = new Track([p(0), p(2), p(2, 2)]);
  assert.equal(track.length, 4);
  assert.deepEqual(track.at(0, p(9)), p(0));
  assert.deepEqual(track.at(0.25, p(9)), p(1));
  assert.deepEqual(track.at(0.5, p(9)), p(2));
  assert.deepEqual(track.at(0.75, p(9)), p(2, 1));
  assert.deepEqual(track.at(1, p(9)), p(2, 2));
  assert.deepEqual(track.at(7, p(9)), p(2, 2));
});

test("a track that goes nowhere stays put", () => {
  const track = new Track([p(3), p(3)]);
  assert.deepEqual(track.at(0.5, p(9)), p(3));
});

test("the walked cells are the path up to the new position", () => {
  assert.deepEqual(walked(10, [11, 12, 13, 14], 13), [10, 11, 12, 13]);
  assert.equal(walked(10, [11, 12], 10), undefined);
  assert.equal(walked(10, [11, 12], 99), undefined);
});

test("a move lasts about as long as the gap between snapshots", () => {
  assert.equal(glideDuration(undefined, 5000), 1000);
  assert.equal(glideDuration(4000, 5000), 1000);
  assert.equal(glideDuration(4900, 5000), 300);
  assert.equal(glideDuration(1000, 5000), 1200);
});
