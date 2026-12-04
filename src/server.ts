import express from "express";
import { createServer } from "node:http";
import { fileURLToPath } from "node:url";
import { Client, Room, Server } from "@colyseus/core";
import { WebSocketTransport } from "@colyseus/ws-transport";
import { MAP_SIZES } from "./world";
import { Game, type Options } from "./sim";
class MarchRoom extends Room {
  game!: Game;
  private pages = new Map<string, number>();
  private towns = new Map<string, number>();
  onCreate(o: Partial<Options>) {
    this.game = new Game(o);
    this.maxClients = this.game.opts.solo
      ? 1
      : this.game.opts.mapSize === MAP_SIZES[0]
        ? 2
        : this.game.opts.mapSize === MAP_SIZES[1]
          ? 4
          : 8;
    this.onMessage("register", (client, page) => {
      if (typeof page !== "number" || !Number.isSafeInteger(page) || page < 0)
        return;
      this.pages.set(client.sessionId, page);
      this.sendView(client);
    });
    this.onMessage("town", (client, at) => {
      if (
        typeof at !== "number" ||
        !this.game.towns(client.sessionId).some((t) => this.game.home(t) === at)
      )
        return;
      this.towns.set(client.sessionId, at);
      this.pages.delete(client.sessionId);
      this.sendView(client);
    });
    this.onMessage("sync", (c) => this.sendView(c));
    this.onMessage("order", (c, msg) => {
      try {
        if (!msg || typeof msg !== "object") throw Error("Invalid order.");
        const result = this.game.action(c.sessionId, msg);
        if (result && "town" in result)
          this.towns.set(c.sessionId, result.town);
        if (result) c.send("orderResult", result);
        if (msg.op === "start") void this.lock();
        this.refresh();
      } catch (e) {
        c.send("orderResult", { rejected: true });
        c.send("notice", e instanceof Error ? e.message : "Order rejected.");
      }
    });
    let elapsed = 0;
    this.setSimulationInterval((dt) => {
      if (!this.game.active || this.game.ended) return;
      elapsed += dt;
      if (elapsed < 1000) return;
      while (elapsed >= 1000) {
        this.game.tick();
        elapsed -= 1000;
      }
      this.refresh();
    }, 200);
  }
  sendView(c: Client) {
    if (this.game.players.has(c.sessionId))
      c.send(
        "view",
        this.game.view(
          c.sessionId,
          this.pages.get(c.sessionId),
          this.towns.get(c.sessionId),
        ),
      );
  }
  refresh() {
    for (const c of this.clients) this.sendView(c);
  }
  onJoin(c: Client, o: { name?: unknown }) {
    this.game.add(c.sessionId, typeof o.name === "string" ? o.name : "Settler");
    this.refresh();
  }
  async onLeave(c: Client, consented: boolean) {
    const p = this.game.players.get(c.sessionId);
    if (!p) return;
    p.connected = false;
    this.refresh();
    if (!consented) {
      try {
        await this.allowReconnection(c, 120);
        p.connected = true;
        this.refresh();
        return;
      } catch {}
    }
    this.pages.delete(c.sessionId);
    this.towns.delete(c.sessionId);
    if (!this.game.active) {
      this.game.players.delete(c.sessionId);
      if (this.game.host === c.sessionId)
        this.game.host = this.game.players.keys().next().value ?? "";
    }
    this.refresh();
  }
}
const app = express();
app.get("/health", (_req, res) => {
  res.json({ game: "Marchwater", version: 8, ready: true });
});
app.use(express.static(fileURLToPath(new URL("../dist", import.meta.url))));
const http = createServer(app);
const server = new Server({
  transport: new WebSocketTransport({ server: http, maxPayload: 8192 }),
});
server.define("march", MarchRoom);
const port = Number(process.env.PORT ?? 2574);
await server.listen(port, process.env.BIND ?? "0.0.0.0");
console.log("Marchwater ready on http://localhost:" + port);
