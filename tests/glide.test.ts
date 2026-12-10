import test from "node:test";
import assert from "node:assert/strict";
import { Glide, GLIDE_SECONDS, traveled } from "../web/core/glide";
import { Game } from "../src/sim";
import { cell, dist, xy, YEAR } from "../src/world";

const line = (from: number, to: number) =>
  Array.from({ length: to - from }, (_, i) => ({ x: from + i + 1, z: 0 }));

test("traveled returns the tiles passed since the previous snapshot", () => {
  assert.deepEqual(traveled(5, [6, 7, 8], 5), []);
  assert.deepEqual(traveled(5, [6, 7, 8, 9], 8), [6, 7, 8]);
  assert.deepEqual(traveled(5, [6, 7, 8], 42), [42]);
});

test("a glide covers one snapshot at a constant speed and ends exactly on the last tile", () => {
  const g = new Glide({ x: 0, z: 0 });
  g.push(line(0, 8));
  const dt = 1 / 60,
    steps: number[] = [];
  let last = g.x;
  for (let t = 0; t < GLIDE_SECONDS - 1e-9; t += dt) {
    g.step(dt);
    steps.push(g.x - last);
    last = g.x;
  }
  assert.ok(Math.abs(g.x - 8) < 1e-6, `ended at ${g.x}`);
  assert.ok(!g.moving);
  for (const s of steps.slice(0, -1))
    assert.ok(Math.abs(s - steps[0]) < 1e-9, "speed changed mid-route");
});

test("a new snapshot continues from where the figure is without going back or stopping", () => {
  const g = new Glide({ x: 0, z: 0 });
  let tile = 0,
    previous = 0,
    idle = 0;
  const dt = 1 / 60;
  for (let second = 0; second < 12; second++) {
    g.push(line(tile, tile + 8));
    tile += 8;
    for (let i = 0; i < 60; i++) {
      g.step(dt);
      assert.ok(g.x >= previous - 1e-9, "figure moved backwards");
      assert.ok(g.x <= tile + 1e-9, "figure ran ahead of the server");
      if (second > 1 && g.x === previous) idle++;
      previous = g.x;
    }
  }
  assert.equal(idle, 0, "figure stalled between snapshots");
  // The steady lag behind the server stays below one snapshot of travel.
  assert.ok(tile - g.x < 8, `lagging ${tile - g.x} tiles`);
});

test("the figure turns to face where it is going", () => {
  const g = new Glide({ x: 0, z: 0 });
  g.push([{ x: 10, z: 0 }]);
  for (let i = 0; i < 30; i++) g.step(1 / 30);
  assert.ok(Math.abs(g.yaw - Math.PI / 2) < 0.01);
  g.push([{ x: 10, z: 10 }]);
  for (let i = 0; i < 30; i++) g.step(1 / 30);
  assert.ok(Math.abs(g.yaw) < 0.01);
});

test("finish and place skip the animation", () => {
  const g = new Glide({ x: 0, z: 0 });
  g.push(line(0, 8));
  g.finish();
  assert.equal(g.x, 8);
  assert.ok(!g.moving);
  g.place({ x: 3, z: 4 });
  assert.deepEqual([g.x, g.z], [3, 4]);
});

test("a shared-tile offset eases in instead of snapping", () => {
  const g = new Glide({ x: 0, z: 0 });
  g.setOffset(0.5, 0);
  g.step(1 / 60);
  assert.ok(g.ox > 0 && g.ox < 0.5);
  for (let i = 0; i < 120; i++) g.step(1 / 60);
  assert.ok(Math.abs(g.ox - 0.5) < 0.01);
});

test("snapshots from a real march always yield a continuous route for the glide to follow", (t) => {
  const game = new Game({
    template: "Tidal Coast",
    mapSize: 384,
    seed: 76392,
    solo: true,
  });
  const realm = game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  realm.people[0].job = realm.people[0].trade = "Infantry";
  realm.stock.boats = 1;
  game.action("A", { op: "form", kind: "Vessel", job: "Infantry", n: 1 });
  const crew = game.parties[0];
  crew.at = cell(382, 4);
  crew.stock.food = crew.stock.water = 12;
  const destination = cell(382, 379);
  game.action("A", {
    op: "order",
    id: crew.id,
    mission: "March",
    at: destination,
  });

  let previous = game.view("A").realm!.parties[0],
    hops = 0,
    ticks = 0,
    fewest = Infinity,
    most = 0;
  while (crew.at !== destination && game.time < 4 * YEAR) {
    game.tick();
    const now = game.view("A").realm!.parties[0];
    if (now.at !== previous.at) {
      const cells = traveled(previous.at, previous.path, now.at);
      // The route came from the previous snapshot rather than the straight-line fallback.
      assert.ok(cells.length >= 1 && cells.at(-1) === now.at);
      let from = previous.at;
      for (const next of cells) {
        assert.ok(dist(from, next) <= 1.5, "route has a gap");
        from = next;
      }
      fewest = Math.min(fewest, cells.length);
      most = Math.max(most, cells.length);
      hops += cells.length;
      ticks++;
    }
    previous = now;
  }
  assert.equal(crew.at, destination);
  assert.ok(xy(destination).z > 0);
  t.diagnostic(
    `${ticks} moving ticks, ${fewest}–${most} tiles per tick, ${hops} tiles in total`,
  );
});
