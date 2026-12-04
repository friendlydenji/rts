import { Client, Room } from "@colyseus/core";
import { Game, type Action, type Options } from "../sim";
import { roomOptions, RuleError } from "../sim/state";
import { MAP_SIZES } from "../world";
import { loadMap, roomTerrain } from "./maps";

const publicOrders = new Set(["claim", "start", "surrender", "advance"]);
function isAction(value: unknown): value is Action {
  return (
    typeof value === "object" &&
    value !== null &&
    "op" in value &&
    typeof value.op === "string"
  );
}

export class MarchRoom extends Room {
  game!: Game;
  private pages = new Map<string, number>();
  private towns = new Map<string, number>();
  private dirty = new Set<string>();
  private permits = new Map<
    string,
    { tokens: number; at: number; warned: number }
  >();
  private failed = false;

  async onCreate(input: Partial<Options>) {
    const options = roomOptions(input);
    let terrain;
    try {
      terrain = await loadMap(options);
    } catch (error) {
      console.error("Room map generation failed", error);
      throw new RuleError("Could not prepare the map. Try again shortly.");
    }
    this.game = new Game(options, undefined, terrain);
    roomTerrain.set(this.roomId, terrain.packed);
    this.maxClients = options.solo
      ? 1
      : options.mapSize === MAP_SIZES[0]
        ? 2
        : options.mapSize === MAP_SIZES[1]
          ? 4
          : 8;
    this.onMessage("register", (client, page: unknown) => {
      if (
        !this.allow(client) ||
        typeof page !== "number" ||
        !Number.isSafeInteger(page) ||
        page < 0
      )
        return;
      this.pages.set(client.sessionId, page);
      this.dirty.add(client.sessionId);
    });
    this.onMessage("town", (client, at: unknown) => {
      if (
        !this.allow(client) ||
        typeof at !== "number" ||
        !this.game.towns(client.sessionId).some((t) => this.game.home(t) === at)
      )
        return;
      this.towns.set(client.sessionId, at);
      this.pages.delete(client.sessionId);
      this.dirty.add(client.sessionId);
    });
    this.onMessage("sync", (client) => {
      if (this.allow(client)) this.dirty.add(client.sessionId);
    });
    this.onMessage("order", (client, message: unknown) => {
      if (!this.allow(client)) return;
      try {
        if (!isAction(message)) throw new RuleError("Invalid order.");
        const result = this.game.action(client.sessionId, message);
        if (result && "town" in result)
          this.towns.set(client.sessionId, result.town);
        if (result) client.send("orderResult", result);
        if (message.op === "start") void this.lock();
        if (publicOrders.has(message.op)) this.invalidateAll();
        else this.dirty.add(client.sessionId);
      } catch (error) {
        if (!(error instanceof RuleError))
          console.error("Unexpected order error", this.roomId, error);
        client.send("orderResult", { rejected: true });
        client.send(
          "notice",
          error instanceof RuleError ? error.message : "Order rejected.",
        );
      }
    });
    let elapsed = 0;
    this.setSimulationInterval((dt) => {
      if (this.failed) return;
      try {
        if (this.game.active && !this.game.ended) {
          elapsed += dt;
          while (elapsed >= 1000) {
            this.game.tick();
            this.invalidateAll();
            elapsed -= 1000;
          }
        }
        for (const client of this.clients) {
          if (
            this.dirty.delete(client.sessionId) &&
            this.game.hasSeat(client.sessionId)
          )
            client.send(
              "view",
              this.game.view(
                client.sessionId,
                this.pages.get(client.sessionId),
                this.towns.get(client.sessionId),
              ),
            );
        }
      } catch (error) {
        this.failed = true;
        console.error("Room simulation failed", this.roomId, error);
        this.broadcast("notice", "This room stopped after a simulation error.");
        void this.disconnect(1011).catch((error) =>
          console.error("Room shutdown failed", this.roomId, error),
        );
      }
    }, 100);
  }
  onDispose() {
    roomTerrain.delete(this.roomId);
  }
  private allow(client: Client) {
    if (this.failed) return false;
    const now = performance.now(),
      seat = client.sessionId;
    const bucket = this.permits.get(seat) ?? {
      tokens: 12,
      at: now,
      warned: -Infinity,
    };
    bucket.tokens = Math.min(12, bucket.tokens + (now - bucket.at) * 0.006);
    bucket.at = now;
    this.permits.set(seat, bucket);
    if (bucket.tokens >= 1) {
      bucket.tokens--;
      return true;
    }
    if (now - bucket.warned >= 1000) {
      bucket.warned = now;
      client.send("notice", "Too many requests. Try again shortly.");
      client.send("orderResult", { rejected: true });
    }
    return false;
  }
  private invalidateAll() {
    for (const c of this.clients) this.dirty.add(c.sessionId);
  }
  onJoin(c: Client, o: { name?: unknown }) {
    this.game.add(c.sessionId, typeof o.name === "string" ? o.name : "Settler");
    this.invalidateAll();
  }
  async onLeave(c: Client, consented: boolean) {
    if (!this.game.hasSeat(c.sessionId)) return;
    this.game.setConnected(c.sessionId, false);
    this.invalidateAll();
    if (!consented && !this.failed) {
      try {
        await this.allowReconnection(c, 120);
        this.game.setConnected(c.sessionId, true);
        this.invalidateAll();
        return;
      } catch {}
    }
    this.pages.delete(c.sessionId);
    this.towns.delete(c.sessionId);
    this.permits.delete(c.sessionId);
    this.dirty.delete(c.sessionId);
    this.game.leave(c.sessionId);
    this.invalidateAll();
  }
}
