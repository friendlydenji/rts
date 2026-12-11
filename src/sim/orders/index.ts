import { survey } from "../systems/knowledge";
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
    const s = range(c.site, 0, game.world.sites.length - 1);
    need(
      ![...game.players.values()].some((q) => q !== p && q.site === s),
      "Land already claimed.",
    );
    p.site = s;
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
