import { builtSeed } from "../world/startup-map";
import { Client, Room } from "@colyseus/core";
import { Game, type Action, type Options } from "../sim";
import { roomOptions, RuleError } from "../sim/state";
import { defaultMap, isPlayableMap, seatLimit } from "../mapdefs";
import { loadMap, roomTerrain } from "./maps";

const publicOrders = new Set(["claim", "start", "placeCamp", "surrender", "advance"]);
// A seat gets at most one view per interval. A request after a quiet interval is
// answered at once; a burst is combined into the next scheduled delivery.
const VIEW_INTERVAL_MS = 100;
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
  private sentAt = new Map<string, number>();
  private permits = new Map<
    string,
    { tokens: number; at: number; warned: number }
  >();
  private failed = false;
  private advanceRemaining = 0;

  async onCreate(input: Partial<Options>) {
    const development = process.env.MARCHWATER_GENERATE_MAPS === "1";
    const template = input.template ?? defaultMap;
    if (typeof template !== "string" || !isPlayableMap(template))
      throw new RuleError("This map is not available.");
    const options = roomOptions({ ...input, template, ...(development ? {} : { seed: input.seed ?? builtSeed }) });
    if (!development && options.seed !== builtSeed)
      throw new RuleError("This seed is not included in the installed maps.");
    let terrain;
    try {
      terrain = await loadMap(options);
    } catch (error) {
      console.error("Room map generation failed", error);
      throw new RuleError("Could not prepare the map. Try again shortly.");
    }
    this.game = new Game(options, undefined, terrain);
    roomTerrain.set(this.roomId, terrain.packed);
    this.maxClients = seatLimit(options);
    this.onMessage("register", (client, page: unknown) => {
      if (
        !this.allow(client) ||
        typeof page !== "number" ||
        !Number.isSafeInteger(page) ||
        page < 0
      )
        return;
      this.pages.set(client.sessionId, page);
      this.deliver(client);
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
      this.deliver(client);
    });
    this.onMessage("sync", (client) => {
      if (this.allow(client)) this.deliver(client);
    });
    this.onMessage("order", (client, message: unknown) => {
      if (!this.allow(client, true)) return;
      try {
        if (!isAction(message)) throw new RuleError("Invalid order.");
        if (this.advanceRemaining)
          throw new RuleError("Time is advancing. Wait for it to finish.");
        const result = this.game.action(
          client.sessionId,
          message,
          (seconds) => {
            this.advanceRemaining = seconds;
            client.send("notice", "Advancing time…");
          },
        );
        if (result && "town" in result)
          this.towns.set(client.sessionId, result.town);
        if (result) client.send("orderResult", result);
        if (message.op === "start") void this.lock();
        if (publicOrders.has(message.op)) this.invalidateAll();
        this.deliver(client);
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
        if (this.advanceRemaining) {
          elapsed = 0;
          const deadline = performance.now() + 8;
          do {
            this.game.tick();
            this.advanceRemaining--;
          } while (
            this.advanceRemaining &&
            !this.game.ended &&
            performance.now() < deadline
          );
          if (this.game.ended) this.advanceRemaining = 0;
          if (!this.advanceRemaining)
            this.broadcast("notice", "Time advance complete.");
          this.invalidateAll();
        } else if (this.game.active && !this.game.ended) {
          elapsed += dt;
          while (elapsed >= 1000) {
            this.game.tick();
            this.invalidateAll();
            elapsed -= 1000;
          }
        }
        for (const client of this.clients)
          if (this.dirty.has(client.sessionId)) this.sendView(client);
      } catch (error) {
        this.failed = true;
        console.error("Room simulation failed", this.roomId, error);
        this.broadcast("notice", "This room stopped after a simulation error.");
        void this.disconnect(1011).catch((error) =>
          console.error("Room shutdown failed", this.roomId, error),
        );
      }
    }, VIEW_INTERVAL_MS);
  }
  private sendView(client: Client) {
    this.dirty.delete(client.sessionId);
    this.sentAt.set(client.sessionId, performance.now());
    if (this.game.hasSeat(client.sessionId))
      client.send(
        "view",
        this.game.view(
          client.sessionId,
          this.pages.get(client.sessionId),
          this.towns.get(client.sessionId),
        ),
      );
  }
  private deliver(client: Client) {
    const idle =
      performance.now() - (this.sentAt.get(client.sessionId) ?? -Infinity);
    if (idle >= VIEW_INTERVAL_MS) this.sendView(client);
    else this.dirty.add(client.sessionId);
  }
  onDispose() {
    roomTerrain.delete(this.roomId);
  }
  /**
   * Spends one request from the seat's budget. A throttled order always gets a
   * rejection, because the browser keeps its command locked until it hears
   * back. Other requests never produce an orderResult, which would clear the
   * lock of an order that is still in flight. The notice text is rate limited.
   */
  private allow(client: Client, order = false) {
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
    if (order) client.send("orderResult", { rejected: true });
    if (now - bucket.warned >= 1000) {
      bucket.warned = now;
      client.send("notice", "Too many requests. Try again shortly.");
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
    this.sentAt.delete(c.sessionId);
    this.game.leave(c.sessionId);
    this.invalidateAll();
  }
}
