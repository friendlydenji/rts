import { proportional } from "../../population";
import { GOODS, JOBS, TROOPS, dist } from "../../world";
import { choose, need, range } from "../state";
import { domain, occupiedCells, port } from "../systems/territory";
import { type OrderContext } from "./context";

export const economyOrders = {
  cargo({ game, p, c }: OrderContext) {
    const army = game.army(p, c.id);
    need(
      domain(game, p, army.at) ||
        (army.kind === "Vessel" &&
          game.built(p, "Boatyard") &&
          army.at === port(game, p)),
      "Bring the expedition to the settlement.",
    );
    const good = choose(c.good, GOODS);
    const amount = range(c.amount, -999, 999);
    need(
      amount >= 0 ? p.stock[good] >= amount : army.stock[good] >= -amount,
      "Insufficient cargo.",
    );
    need(
      amount <= 0 ||
        game.capacity(army) >=
          GOODS.reduce((sum, key) => sum + army.stock[key], amount),
      "Insufficient carrying space.",
    );
    p.stock[good] -= amount;
    army.stock[good] += amount;
    return {};
  },
  assign({ game, p, c }: OrderContext) {
    const from = choose(c.from, JOBS),
      to = choose(c.to, JOBS),
      n = range(c.n, 1, Math.max(120, p.people.length));
    need(from !== to, "Choose a different occupation.");
    const selected = proportional(
      p.people.filter((v) => v.job === from && game.adult(v)),
      n,
    );
    need(selected.length === n, "Too few available adults.");
    if (TROOPS.includes(to))
      need(game.built(p, "Barracks"), "Build barracks first.");
    for (const v of selected) {
      v.startingSkill[to] ??= v.trade === to ? 10 : v.trade === "Idle" ? 8 : 5;
      v.job = to;
      v.load = 0;
    }
    return;
  },
  sow({ game, p, c, at }: OrderContext) {
    const pos = at(),
      kind = choose(c.kind, ["seeds", "rye"] as const),
      n = range(c.n, 1, 120);
    need(
      ["meadow", "field"].includes(game.world.tiles[pos].ground) &&
        dist(game.home(p), pos) <= 5 &&
        !p.crops.some((f) => f.at === pos) &&
        !occupiedCells(game).has(pos) &&
        !game.world.sites.some((s) => s.at === pos),
      "Select open farmland near your settlement.",
    );
    need(p.stock[kind] >= n, "Insufficient seed.");
    p.stock[kind] -= n;
    p.crops.push({ at: pos, kind, quantity: n, growth: 0 });
    return;
  },
  workshop({ p, c }: OrderContext) {
    p.workshop = choose(c.product, ["guns", "carts"] as const);
    return;
  },
  harvest({ p, c }: OrderContext) {
    p.harvest = range(c.percent, 0, 100);
    return;
  },
};
