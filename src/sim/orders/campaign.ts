import { YEAR } from "../../world";
import { need, range } from "../state";
import { eliminate, victory } from "../systems/capture";
import { tick } from "../tick";
import { type OrderContext } from "./context";

export const campaignOrders = {
  advance({ game, id, c, scheduleAdvance }: OrderContext) {
    need(
      game.opts.solo && id === game.host,
      "Advance time is only available in solo dev mode.",
    );
    const years = range(c.years, 1, 5);
    if (scheduleAdvance) {
      scheduleAdvance(years * YEAR);
      return;
    }
    for (let i = 0; i < years * YEAR && !game.ended; i++) tick(game);
    return;
  },
  surrender({ game, realm }: OrderContext) {
    eliminate(game, realm);
    victory(game);
    return;
  },
};
