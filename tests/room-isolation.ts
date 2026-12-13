import { builtSeed } from "../src/world/startup-map";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { setTimeout as delay } from "node:timers/promises";
import { matchMaker, Server } from "@colyseus/core";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { Client, type Room } from "colyseus.js";
import { MarchRoom } from "../src/net/room";
import type { Snapshot } from "../src/sim";

async function waitFor(predicate: () => boolean, message: string) {
  const deadline = Date.now() + 8000;
  while (!predicate() && Date.now() < deadline) await delay(20);
  assert.ok(predicate(), message);
}

function observe(room: Room) {
  const views: Snapshot[] = [];
  const notices: string[] = [];
  const results: { rejected?: boolean }[] = [];
  let closeCode: number | undefined;
  room.onMessage("view", (view: Snapshot) => views.push(view));
  room.onMessage("notice", (message: string) => notices.push(message));
  room.onMessage("orderResult", (result) => results.push(result));
  room.onLeave((code) => {
    closeCode = code;
  });
  room.send("sync");
  return {
    views,
    notices,
    results,
    get closeCode() {
      return closeCode;
    },
  };
}

// Run on an ephemeral loopback port. Faults are injected through the test's
// direct reference to one room instance, never through a public message type.
export async function checkRoomIsolation() {
  const http = createServer();
  const server = new Server({
    greet: false,
    gracefullyShutdown: false,
    transport: new WebSocketTransport({ server: http, maxPayload: 8192 }),
  });
  server.define("march", MarchRoom);
  const seats: Room[] = [];
  await server.listen(0, "127.0.0.1");
  try {
    const address = http.address();
    assert.ok(address && typeof address === "object");
    const client = new Client("ws://127.0.0.1:" + address.port);
    const options = { solo: true, population: 8, seed: builtSeed };
    const broken = await client.create("march", { ...options, solo: false });
    seats.push(broken);
    const observed = observe(broken);
    const peer = await client.joinById(broken.roomId);
    seats.push(peer);
    const peerSeat = observe(peer);
    const peerViews = peerSeat.views;
    peer.send("order", { op: "claim", site: 2 });
    const healthy = await client.create("march", options);
    seats.push(healthy);
    const witness = observe(healthy);
    await waitFor(
      () => !!observed.views.length && !!witness.views.length,
      "Both rooms sent initial views",
    );
    const instance = matchMaker.getLocalRoomById(broken.roomId);
    assert.ok(instance instanceof MarchRoom);
    const observedGame = instance.game;
    const action = observedGame.action.bind(observedGame);
    let claims = 0;
    observedGame.action = (id, command) => {
      if (command.op === "internal-test-fault")
        throw Error("confidential fault marker");
      if (command.op === "claim") claims++;
      return action(id, command);
    };

    broken.send("order", { op: "claim", site: -1 });
    broken.send("order", { op: "internal-test-fault" });
    await waitFor(
      () => observed.notices.includes("Order rejected."),
      "Unexpected order errors are sanitized",
    );
    assert.ok(observed.notices.includes("Value outside permitted range."));
    assert.ok(observed.notices.every((text) => !text.includes("confidential")));
    claims = 0;
    const viewsBeforeBurst = observed.views.length;
    for (let i = 0; i < 60; i++)
      broken.send("order", { op: "claim", site: i % 2 });
    healthy.send("order", { op: "claim", site: 0 });
    healthy.send("order", { op: "start" });
    await waitFor(
      () => witness.views.some((view) => view.active),
      "Other seat remains responsive during a flood",
    );
    await waitFor(
      () => observed.notices.some((text) => text.includes("Too many requests")),
      "Flood was limited",
    );
    await waitFor(
      () => observed.views.length > viewsBeforeBurst,
      "Accepted claims reached the requesting seat",
    );
    assert.ok(claims > 1 && claims < 60);
    assert.ok(
      observed.results.filter((r) => r.rejected).length >= 60 - claims,
      "Every throttled order is answered, so the browser never stays locked",
    );
    assert.ok(
      observed.views.length - viewsBeforeBurst < claims,
      "Claims were batched into fewer views",
    );

    // Throttled non-order requests warn the player but must not look like order results.
    for (let i = 0; i < 40; i++) peer.send("sync");
    await waitFor(
      () => peerSeat.notices.some((text) => text.includes("Too many requests")),
      "Sync flood was limited",
    );
    assert.equal(
      peerSeat.results.filter((r) => r.rejected).length,
      0,
      "A throttled sync must not clear the browser's pending order",
    );

    await delay(300);
    broken.send("order", { op: "start" });
    await waitFor(
      () => peerViews.some((view) => view.active),
      "Peer saw campaign start",
    );
    const peerStart = peerViews.length;
    const ownerStart = observed.views.length;
    await delay(200);
    broken.send("order", { op: "harvest", percent: 77 });
    await waitFor(
      () =>
        observed.views
          .slice(ownerStart)
          .some((view) => view.realm?.harvest === 77),
      "Owner saw private harvest order",
    );
    const sentToPeer = peerViews.slice(peerStart);
    assert.ok(
      sentToPeer.every(
        (view, index) => view.time > peerViews[peerStart + index - 1].time,
      ),
      "Private order must not refresh a peer between ticks",
    );

    observedGame.tick = () => {
      throw Error("injected tick failure");
    };
    await waitFor(
      () => observed.closeCode !== undefined,
      "Faulty room disconnected",
    );
    assert.equal(observed.closeCode, 1011);
    const healthyTime = witness.views.at(-1)!.time;
    await waitFor(
      () => witness.views.at(-1)!.time > healthyTime,
      "Sibling room ticked after the fault",
    );
    assert.equal(witness.closeCode, undefined);
    console.log(
      "Order flood limited, refreshes batched, unexpected errors sanitized, sibling continued after an injected tick fault.",
    );
  } finally {
    // A failed room has already closed its socket.
    await Promise.allSettled(
      seats.filter((s) => s.connection.isOpen).map((s) => s.leave()),
    );
    await server.gracefullyShutdown(false);
  }
}
