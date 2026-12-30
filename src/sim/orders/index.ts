import { gatheringOrders } from "./gathering";
import { survey } from "../systems/knowledge";
import { freeStart, holdName, judge, resourcesAt } from "../founding";
import { xy } from "../../world";
import { type Action, GameState, need, range } from "../state";
import { campaignOrders } from "./campaign";
import { type OrderHandler, type OrderResult } from "./context";
import { economyOrders } from "./economy";
import { militaryOrders } from "./military";
import { settlementOrders } from "./settlement";

const handlers = new Map<string, OrderHandler>(
  Object.entries({
    ...militaryOrders,
    ...settlementOrders,
    ...economyOrders,
    ...campaignOrders,
    ...gatheringOrders,
  }),
);
export function action(
  game: GameState,
  id: string,
  c: Action,
  scheduleAdvance?: (seconds: number) => void,
): OrderResult {
  const realm = game.getRealm(id);
  const p =
    game.active && typeof c.town === "number"
      ? game.villages.get(c.town)
      : realm;
  need(p && p.id === id, "Select your own town.");
  if (c.op === "claim") {
    need(!game.active, "Match already started.");
    if (c.at !== undefined) {
      need(freeStart(game), "Choose one of the founding sites.");
      const place = range(c.at, 0, game.world.tiles.length - 1);
      const found = judge(game, place, p);
      const name = String(c.name ?? "").trim().slice(0, 30) || holdName(game.world, place);
      p.site = -1;
      p.anchor = place;
      p.townName = name;
      p.resources = resourcesAt(place, name, found);
      return;
    }
    const s = range(c.site, 0, game.world.sites.length - 1);
    need(
      ![...game.players.values()].some((q) => q !== p && q.site === s),
      "Land already claimed.",
    );
    p.site = s;
    p.anchor = p.townName = p.resources = undefined;
    return;
  }
  if (c.op === "start") {
    need(id === game.host, "Only the host can begin.");
    game.start();
    for (const player of game.players.values()) survey(game, player);
    return;
  }
  need(
    game.active && !game.ended && !realm.out,
    "Your realm cannot issue orders.",
  );
  need(p.campPlaced !== false || ["campMove", "placeCamp", "surrender", "advance"].includes(c.op),
    "Place your starting tent first.");
  const at = () => {
    const position = range(c.at, 0, game.world.tiles.length - 1);
    const { x, z } = xy(position);
    need(
      x < game.world.width && z < game.world.height,
      "Choose a location on the map.",
    );
    return position;
  };
  const handle = handlers.get(c.op);
  need(handle, "Unknown order.");
  return handle({ game, p, realm, id, c, at, scheduleAdvance });
}
