import {
  CAPITAL_HOLD,
  dist,
  emptyStock,
  MODES,
  seasonAt,
  TROOPS,
} from "../../world";
import { type Realm, GameState } from "../state";
import { combatPower } from "./demography";
import { territoryChanged } from "./territory";

export function capture(game: GameState) {
  const points = [
    ...game.world.objectives,
    ...game.towns().filter(p => p.campPlaced !== false).map(p => game.home(p)),
  ];
  for (const point of points) {
    const present = game.parties.filter(
      (a) =>
        a.kind !== "Convoy" && a.kind !== "Civilians" && dist(a.at, point) <= 1,
    );
    const ids = [...new Set(present.map((a) => a.owner))];
    if (ids.length !== 1 || game.owners.get(point) === ids[0]) {
      game.sieges.delete(point);
      continue;
    }
    const old = game.owners.get(point),
      owner = game.getRealm(ids[0]);
    const homeland = game.villages.get(point);
    if (homeland) {
      if (!present.some((a) => a.mission === "Engage")) {
        game.sieges.delete(point);
        continue;
      }
      const defenders = combatPower(
        game,
        homeland.people.filter(
          (v) => TROOPS.includes(v.trade) && v.job === v.trade,
        ),
      );
      if (
        homeland.id === old &&
        defenders >=
          present.reduce((n, a) => n + combatPower(game, a.people), 0)
      ) {
        game.sieges.delete(point);
        continue;
      }
      const siege = game.sieges.get(point);
      if (siege?.owner !== owner.id) {
        game.sieges.set(point, { owner: owner.id, since: game.time });
        continue;
      }
      if (
        game.time - siege.since <
        (game.regionCells.has(homeland) ||
        homeland.works.some(
          (w) => w.kind === "Walls" && w.progress === 1 && w.end === undefined,
        )
          ? 45
          : 20)
      )
        continue;
      game.sieges.delete(point);
    }
    game.owners.set(point, owner.id);
    game.note(owner, "Control established.", point);
    if (
      homeland &&
      old &&
      game.opts.mode === "Conquest" &&
      !homeland.out &&
      homeland.id !== owner.id
    ) {
      const former = game.getRealm(homeland.id);
      if (homeland === former) {
        const replacement = game.towns(former.id).find((t) => t !== homeland);
        if (replacement) {
          Object.assign(replacement, {
            connected: former.connected,
            name: former.name,
            site: former.site,
            reports: former.reports,
            seen: former.seen,
            command: former.command,
            score: former.score,
            held: former.held,
            offered: former.offered,
            year: former.year,
          });
          game.players.set(former.id, replacement);
        } else {
          // Keep a free-standing account for the defeat screen.
          const defeated = {
            ...former,
            stock: emptyStock(),
            people: [],
            works: [],
            crops: [],
            guests: [],
            seen: new Map(),
            reports: [...former.reports],
          };
          game.players.set(former.id, defeated);
          eliminate(game, defeated);
        }
      }
      homeland.townName ??= game.world.sites[homeland.site]?.name ?? "Fortress";
      homeland.id = owner.id;
      homeland.out = false;
      homeland.seen = owner.seen;
      homeland.reports = owner.reports;
      homeland.command = "";
      homeland.guests = [];
      territoryChanged(game);
    }
  }
  const ruler = game.world.capital < 0 ? "" : (game.owners.get(game.world.capital) ?? "");
  game.streak = ruler ? (game.capitalOwner === ruler ? game.streak + 1 : 1) : 0;
  game.capitalOwner = ruler;
  if (ruler) game.getRealm(ruler).held++;
  if (game.time === seasonAt(game.world, game.time - 1).next)
    for (const at of game.world.objectives) {
      const id = game.owners.get(at);
      if (id) game.getRealm(id).score++;
    }
}
export function eliminate(game: GameState, p: Realm) {
  p.out = true;
  for (const town of game.towns(p.id)) town.out = true;
  territoryChanged(game);
  p.command = "";
  game.parties = game.parties.filter((a) => a.owner !== p.id);
  for (const [at, id] of game.owners) if (id === p.id) game.owners.delete(at);
  game.note(p, "Your realm has fallen.");
}
export function victory(game: GameState) {
  if (game.opts.solo && game.players.get(game.host)?.out === false) return;
  const alive = [...game.players.values()].filter((p) => !p.out);
  let winners: Realm[] = [];
  if (alive.length <= 1) winners = alive;
  else if (game.opts.mode === MODES[0] && game.streak >= CAPITAL_HOLD)
    winners = [game.getRealm(game.capitalOwner)];
  else if (game.time >= game.opts.minutes * 60) {
    const score = (p: Realm) =>
      game.opts.mode === MODES[0]
        ? p.held
        : game.opts.mode === MODES[2]
          ? p.score
          : game.towns(p.id).length;
    const best = Math.max(...alive.map(score));
    winners = alive.filter((p) => score(p) === best);
  } else return;
  game.ended = true;
  game.winner = winners.length === 1 ? winners[0].name : "Draw";
}
