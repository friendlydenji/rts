import { builtSeed } from "../src/world/startup-map";
import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { Client, type Room } from "colyseus.js";
import { manySitesFixture } from "../src/mapdefs/many-sites-fixture";
import { MODES } from "../src/world";
import { terrainHash } from "../src/world/transfer";
import type { Snapshot } from "../src/sim";
const endpoint = process.env.GAME_URL ?? "http://127.0.0.1:2574";
const client = () => new Client(endpoint.replace(/^http/, "ws"));
async function until(f: () => boolean) {
  for (let i = 0; i < 180; i++) {
    if (f()) return;
    await delay(50);
  }
  throw Error("Timed out waiting for synchronized game state.");
}
const cases = MODES.map((mode, index) => ({
  mode, number: index === 0 ? 8 : 2, population: 8 + index,
  selection: { mapSize: index === 0 ? 768 : 384 }, sites: [],
}));
const authored = {
  mode: "Territorial Control", number: 6, population: 8,
  selection: { template: manySitesFixture.id }, sites: [0, 8, 9, 10, 12, 13],
} as const;

for (const [index, scenario] of [...cases, authored].entries()) {
  const { mode, number, population, selection, sites } = scenario;
  const rooms: Room[] = [];
  const views: Snapshot[] = [];
  const register = (r: Room, i: number) => {
    rooms[i] = r;
    r.onMessage("view", (v: Snapshot) => {
      views[i] = v;
    });
    r.onMessage("notice", (m) => console.warn("Order notice:", m));
    r.send("sync");
  };
  try {
    register(
      await client().create("march", {
        name: "Lord 0",
        mode,
        ...selection,
        population,
        seed: builtSeed,
      }),
      0,
    );
    for (let i = 1; i < number; i++)
      register(
        await client().joinById(rooms[0].roomId, { name: "Lord " + i }),
        i,
      );
    await until(() => views[0]?.members.length === number);
    if (scenario === authored)
      await assert.rejects(() => client().joinById(rooms[0].roomId, { name: "Extra seat" }));
    for (let i = 0; i < number; i++)
      rooms[i].send("order", { op: "claim", site: sites[i] ?? i });
    await until(() => views[0].members.every((m) => m.site >= 0));
    rooms[0].send("order", { op: "start" });
    await until(() => rooms.every((_, i) => !!views[i]?.realm));
    assert.equal(views[1].realm!.people.length, population);
    if (scenario === authored) {
      assert.deepEqual(views[0].members.map(({ site }) => site), [...sites]);
      const hash = views[0].mapHash;
      const terrain = await fetch(new URL(`/terrain/${rooms[0].roomId}/${hash}`, endpoint));
      assert.equal(terrain.status, 200);
      const header = terrain.headers.get("X-Map-Metadata");
      assert.ok(header);
      const metadata = JSON.parse(decodeURIComponent(header));
      assert.equal(metadata.width, 128);
      assert.equal(metadata.height, 160);
      assert.equal(metadata.sites.length, 14);
      assert.equal(metadata.objectives.length, 12);
      assert.equal(terrainHash(metadata, await terrain.arrayBuffer()), hash);
      for (const [i, claim] of sites.entries()) assert.equal(views[i].realm?.town, metadata.sites[claim].at);
    }
    const resident = views[0].realm!.people[0].id;
    assert.ok(!JSON.stringify(views[1]).includes(resident));
    if (index === 0) {
      const token = rooms[1].reconnectionToken,
        seat = rooms[1].sessionId;
      await rooms[1].leave(false);
      // The server opens the reconnection window only after it processes the
      // close; reconnecting earlier is a race. Wait until it reports the seat as gone.
      await until(
        () => views[0].members.find((m) => m.id === seat)?.connected === false,
      );
      register(await client().reconnect(token), 1);
      assert.equal(rooms[1].sessionId, seat);
      await until(
        () => views[0].members.find((m) => m.id === seat)?.connected === true,
      );
      await until(() => views[1].time >= 1);
    }
    for (let i = 1; i < number; i++)
      rooms[i].send("order", { op: "surrender" });
    await until(() => rooms.every((_, i) => views[i].ended));
    assert.ok(views.every((v) => v.winner === "Lord 0"));
    console.log(
      (scenario === authored ? "Authored map with 14 sites and 12 objectives" : mode) +
        ": " +
        number +
        " independent WebSocket clients reached the same result.",
    );
  } finally {
    await Promise.allSettled(rooms.map((r) => r.leave()));
  }
}

const { checkRoomIsolation } = await import("./room-isolation");
await checkRoomIsolation();
