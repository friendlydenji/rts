import assert from "node:assert/strict";
import { setTimeout as delay } from "node:timers/promises";
import { Client, type Room } from "colyseus.js";
import { MODES } from "../src/world";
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
for (const [idx, mode] of MODES.entries()) {
  const number = idx === 0 ? 8 : 2,
    rooms: Room[] = [];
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
        mapSize: number === 8 ? 768 : 384,
        population: 8 + idx,
        seed: 310,
      }),
      0,
    );
    for (let i = 1; i < number; i++)
      register(
        await client().joinById(rooms[0].roomId, { name: "Lord " + i }),
        i,
      );
    await until(() => views[0]?.members.length === number);
    for (let i = 0; i < number; i++)
      rooms[i].send("order", { op: "claim", site: i });
    await until(() => views[0].members.every((m) => m.site >= 0));
    rooms[0].send("order", { op: "start" });
    await until(() => rooms.every((_, i) => !!views[i]?.realm));
    assert.equal(views[1].realm!.people.length, 8 + idx);
    const resident = views[0].realm!.people[0].id;
    assert.ok(!JSON.stringify(views[1]).includes(resident));
    if (idx === 0) {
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
      mode +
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
