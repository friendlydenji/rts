import assert from "node:assert/strict";
import test from "node:test";
import { cell, emptyStock } from "../src/world";
import { Motion } from "../web/core/motion";

type Input = NonNullable<Parameters<Motion["sync"]>[0]>;
type Realm = NonNullable<Input["realm"]>;
type Party = Realm["parties"][number];

const party = (id: string, at: number, path: readonly number[] = []): Party => ({
  id, at, path: [...path], kind: "Civilians", people: 3, types: [],
  stock: emptyStock(), capacity: 72, insideTown: undefined,
});
const snapshot = (time: number, parties: readonly Party[], contacts: Realm["contacts"] = []): Input => ({
  time, you: "alder", members: [{ id: "alder" }], realm: { parties, contacts },
});

test("formation follows the intermediate steps in its previous snapshot", () => {
  const motion = new Motion(0);
  motion.sync(snapshot(1, [party("a", cell(4, 4), [cell(5, 5), cell(5, 6)])]), false);
  motion.sync(snapshot(2, [party("a", cell(5, 6))]), false);
  const { poses: [first], moved } = motion.frame(100);
  assert.ok(moved);
  assert.ok(first.x > 4 && first.x < 5);
  assert.equal(first.x, first.z);
  assert.ok(first.yaw > 0);
  assert.ok(first.moving && first.speed > 0);
  for (let time = 200; time <= 1200; time += 100) motion.frame(time);
  const { poses: [arrived] } = motion.frame(1300);
  assert.equal(arrived.x, 5);
  assert.equal(arrived.z, 6);
  for (let time = 1400; time <= 2000; time += 100) motion.frame(time);
  const stopped = motion.frame(2100);
  assert.equal(stopped.poses[0].moving, false);
  assert.equal(stopped.moved, false);
});

test("a reroute glides directly to the reported cell and a time jump places immediately", () => {
  const motion = new Motion(0);
  motion.sync(snapshot(1, [party("a", cell(4, 4), [cell(5, 4)])]), false);
  motion.sync(snapshot(2, [party("a", cell(4, 6))]), false);
  const [reroute] = motion.frame(100).poses;
  assert.equal(reroute.x, 4);
  assert.ok(reroute.z > 4 && reroute.z < 6);
  const [jump] = motion.sync(snapshot(62, [party("a", cell(12, 11))]), false).poses;
  assert.deepEqual([jump.x, jump.z], [12, 11]);
});

test("formations sharing a tile keep their order and ease toward changed offsets", () => {
  const motion = new Motion(0);
  const at = cell(6, 7);
  const parties = Array.from({ length: 6 }, (_, i) => party(String(i), at));
  const { poses } = motion.sync(snapshot(0, parties), false);
  assert.deepEqual(poses.map(({ x, z }) => [x, z]), [
    [4.96, 7], [5.48, 7], [6, 7], [6.52, 7], [7.04, 7], [4.96, 7.46],
  ]);
  motion.sync(snapshot(1, [parties[0]]), false);
  const first = motion.frame(100);
  assert.ok(first.moved);
  assert.equal(first.poses.length, 1);
  assert.ok(first.poses[0].x > 4.96 && first.poses[0].x < 6);
});

test("a suspended tab finishes queued motion and an old contact jumps to its next sighting", () => {
  const motion = new Motion(0);
  const contact = { key: "enemy", at: cell(8, 8), live: false, types: [] };
  motion.sync(snapshot(1, [party("a", cell(4, 4), [cell(5, 4)])], [contact]), false);
  const nextContact = { ...contact, at: cell(9, 9), live: true };
  const { poses } = motion.sync(snapshot(2, [party("a", cell(5, 4))], [nextContact]), false);
  assert.deepEqual([poses[1].x, poses[1].z], [9, 9]);
  const { poses: [own] } = motion.frame(1000);
  assert.deepEqual([own.x, own.z, own.moving], [5, 4, false]);
  assert.deepEqual(motion.sync(undefined, false).poses, []);
});

test("concealment follows the own formation snapshot without changing its appearance model", () => {
  const motion = new Motion(0);
  const own = party("a", cell(4, 4));
  const contact = { key: "enemy", at: cell(8, 8), live: true, types: [] };
  const before = motion.sync(snapshot(1, [own], [contact]), true);
  const after = motion.sync(snapshot(2, [{ ...own, hidden: true }], [contact]), true);
  assert.ok(after.changed);
  assert.equal(after.poses[0].concealed, true);
  assert.equal(after.poses[0].look, before.poses[0].look);
  assert.equal(after.poses[1].concealed, undefined);
  assert.equal(motion.sync(snapshot(3, [own], [contact]), true).poses[0].concealed, undefined);
});
