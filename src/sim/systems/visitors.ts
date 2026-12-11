import { dist, policy, YEAR } from "../../world";
import {
  type Action,
  choose,
  GameState,
  type Guest,
  need,
  type Realm,
  SP,
  uid,
} from "../state";

export function handleGuest(game: GameState, p: Realm, c: Action) {
  const g = p.guests.find(
    (v) => v.id === c.id && ["gate", "admitted"].includes(v.phase),
  );
  need(g, "This visit has ended.");
  const op = choose(c.choice, [
    "Welcome",
    "Trade",
    "Inspect",
    "Decline",
  ] as const);
  if (op === "Welcome" || op === "Trade")
    need(p.gateOpen, "Open the gate first.");
  if (op === "Inspect") {
    need(!g.inspected, "Already inspected.");
    need(p.stock.water >= 1, "Inspection requires one unit of water.");
    p.stock.water--;
    g.inspected = true;
    if ((g.origin || g.special === "Informant") && game.rng() < 0.65) {
      expose(game, p, g);
      return;
    }
    game.note(p, "Inspection finished. No conclusive evidence.");
    return;
  }
  need(g.phase === "gate", "This group has already entered.");
  if (op === "Decline") {
    p.guests = p.guests.filter((v) => v !== g);
    game.note(p, "The travellers left the gate.");
    return;
  }
  if (op === "Trade") {
    need(p.stock.food >= 2, "Trade requires two food.");
    p.stock.food -= 2;
    if (["Rye seed", "Breeding ewes", "Workshop design"].includes(g.special))
      reward(game, p, g.special);
    else {
      p.stock.wood += 2;
      game.note(p, "Exchanged food for timber.");
    }
    p.guests = p.guests.filter((v) => v !== g);
    return;
  }
  g.phase = "admitted";
  g.due = game.time + 18;
  game.note(p, "The travellers have entered the settlement.");
}
export function expose(game: GameState, p: Realm, g: Guest) {
  game.note(
    p,
    g.origin
      ? "Infiltration detected. The sending realm was " +
          game.getRealm(g.origin).name +
          "."
      : "A foreign informant was discovered.",
  );
  p.guests = p.guests.filter((v) => v !== g);
}
const FEVER_SECONDS = 15;

export function reward(game: GameState, p: Realm, s: string) {
  if (s === "Rye seed") p.stock.rye += 4;
  if (s === "Breeding ewes") p.stock.sheep += 2;
  if (s === "Workshop design") p.tech = true;
  if (s === "Fever") p.sick = game.time + FEVER_SECONDS;
  if (s === "Informant") {
    const other = [...game.players.values()].find(
      (q) => q.id !== p.id && !q.out,
    );
    if (other)
      game.note(
        other,
        "A traveller reports " +
          p.name +
          " has " +
          p.people.length +
          " residents.",
        game.home(p),
      );
  }
  if (s) game.note(p, "Arrival event: " + s + ".");
}
const arrivalPolicy = (game: GameState, town: Realm) =>
  policy(town.resources ?? game.world.sites[town.site], game.opts.population);

export function visitors(game: GameState, p: Realm) {
  const account = game.getRealm(p.id);
  const rules = arrivalPolicy(game, p);
  const year = Math.floor((game.time - 1) / YEAR);
  if (year !== account.year) {
    account.year = year;
    account.offered = 0;
  }
  if (
    game.time % rules.interval === 0 &&
    p.gateOpen &&
    game.built(p, "Gate") &&
    game.towns(p.id).every((town) => {
      if (town === p || !town.gateOpen || !game.built(town, "Gate"))
        return true;
      const chance = arrivalPolicy(game, town).chance;
      return (
        chance < rules.chance ||
        (chance === rules.chance && game.home(p) < game.home(town))
      );
    }) &&
    game.rng() < rules.chance * (account.offered >= rules.annualCap ? 0.16 : 1)
  ) {
    const merchant = account.offered >= rules.annualCap || game.rng() < 0.14;
    const count = merchant
      ? 0
      : Math.min(
          account.offered + 1 < rules.annualCap && game.rng() < rules.pair
            ? 2
            : 1,
          rules.annualCap - account.offered,
        );
    const specials = Object.keys(SP);
    const special =
      game.rng() < rules.special
        ? specials[Math.floor(game.rng() * specials.length)]
        : "";
    account.offered += count;
    p.guests.push({
      id: uid(),
      count,
      special,
      merchant,
      phase: "gate",
      due: game.time + 90,
      inspected: false,
      report: "",
      year,
    });
    game.note(p, "Travellers are waiting at the gate.");
  }
  for (const g of [...p.guests]) {
    if (g.due > game.time) continue;
    if (g.phase === "approach") {
      if (!p.gateOpen) {
        p.guests = p.guests.filter((v) => v !== g);
        continue;
      }
      g.phase = "gate";
      g.due = game.time + 90;
      game.note(p, "Travellers are waiting at the gate.");
      continue;
    }
    if (g.phase === "admitted") {
      if ((g.origin || g.special === "Informant") && game.rng() < 0.12) {
        expose(game, p, g);
        continue;
      }
      if (g.origin) {
        g.phase = "return";
        g.report = `At ${game.time}s, observed ${p.people.length} residents and ${p.works.filter((w) => w.progress === 1).length} completed districts in ${p.name}.`;
        g.due =
          game.time +
          Math.ceil(dist(game.home(p), game.home(game.getRealm(g.origin))) / 3);
        continue;
      }
      for (let n = 0; n < g.count; n++) {
        const v = game.person(game.home(p));
        if (g.special === "Gifted settler") v.trait = "Dexterous";
        p.people.push(v);
      }
      reward(game, p, g.special);
      game.note(
        p,
        g.merchant
          ? "The merchants completed their visit."
          : g.count + " settler(s) joined your realm.",
      );
    }
    if (g.phase === "return" && g.origin && g.people) {
      const sender = game.getRealm(g.origin),
        [runner, ...settlers] = g.people;
      if (game.rng() < 0.06) {
        expose(game, p, g);
        continue;
      }
      if (!sender.out) {
        runner.at = game.home(sender);
        sender.people.push(runner);
        game.note(sender, g.report, game.home(p));
      }
      for (const v of settlers) {
        v.at = game.home(p);
        p.people.push(v);
      }
    }
    p.guests = p.guests.filter((v) => v !== g);
  }
}
