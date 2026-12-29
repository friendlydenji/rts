import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { Game } from "../src/sim";
import { SEASON } from "../src/world";
import { deriveScene } from "../web/core/scene";
import type { SceneState } from "../web/render/port";

const game = new Game({ seed: 76392, solo: true }, () => 0.9);
game.add("alder", "Alder");
game.action("alder", { op: "claim", site: 0 });
game.action("alder", { op: "start" });
const snapshot = game.view("alder");
const realm = snapshot.realm!;
const town = realm.towns[0];
const at = town.at;
const view = { selection: { ground: at, units: [], route: [] } };
const busy = {
  ...snapshot,
  realm: {
    ...realm,
    towns: [{
      ...town,
      works: [
        { kind: "Barracks" as const, at: at + 1, progress: 0.45, cells: [at + 1] },
        { kind: "Walls" as const, at: at + 2, progress: 0.65, cells: [at + 2, at + 3] },
      ],
      crops: [{ kind: "rye" as const, at: at + 4, quantity: 6, growth: 0.5 }],
    }],
    occupiedTiles: [[at + 4, 2]] satisfies [number, number][],
  },
};
const winter = {
  ...snapshot,
  time: SEASON * 3,
  realm: {
    ...realm,
    sight: [[at, 6], [at + 2, 2]] satisfies [number, number][],
    civilians: [{ id: "remote", at: at + 3, job: "Idle" as const, town: at + 5 }],
  },
};

function golden(scene: SceneState) {
  const { key, ...data } = scene;
  assert.equal(key, JSON.stringify(scene.pieces));
  return JSON.parse(JSON.stringify(data));
}

const fixture = new URL("./fixtures/scene.json", import.meta.url);
test("scene data matches the new town, construction, and winter fixtures", () => {
  const scenes = [
    golden(deriveScene(game.world, snapshot, view)),
    golden(deriveScene(game.world, busy, view)),
    golden(deriveScene(game.world, winter, view)),
  ];
  assert.deepEqual(scenes, JSON.parse(readFileSync(fixture, "utf8")));
});

test("people, season and selection can change without rebuilding static pieces", () => {
  const before = deriveScene(game.world, snapshot, view);
  const after = deriveScene(game.world, winter, { selection: { units: ["unit"], route: [] } });
  assert.equal(before.key, after.key);
  assert.notEqual(before.season, after.season);
  assert.notDeepEqual(before.people, after.people);
  assert.notEqual(before.key, deriveScene(game.world, busy, view).key);
  const advanced = {
    ...busy, realm: {
      ...busy.realm, towns: [{
        ...busy.realm.towns[0],
        crops: [{ ...busy.realm.towns[0].crops[0], growth: 0.55 }],
      }],
    },
  };
  assert.equal(deriveScene(game.world, busy, view).key, deriveScene(game.world, advanced, view).key);
});

test("objective flags stay hidden until their ground is explored", () => {
  const objective = game.world.objectives.find(at => at !== game.world.capital)!;
  const hidden = deriveScene(game.world, snapshot, { ...view, explored: { has: () => false } });
  assert.ok(!hidden.pieces.some(piece => piece.kind === "flag" && piece.at === objective));
  const surveyed = deriveScene(game.world, snapshot, { ...view, explored: { has: at => at === objective } });
  assert.ok(surveyed.pieces.some(piece => piece.kind === "flag" && piece.at === objective));
});
