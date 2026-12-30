import { survey } from "./systems/knowledge";
import { YEAR, dist } from "../world";
import { GameState } from "./state";
import { capture, victory } from "./systems/capture";
import { ageCensus, demography } from "./systems/demography";
import { economy } from "./systems/economy";
import { advanceResources } from "./systems/resources";
import { gatherParties } from "./systems/gathering";
import { forestry, forestryOn } from "./systems/forestry";
import { march } from "./systems/march";
import { visitors } from "./systems/visitors";
import { spotters } from "./concealment";
import { detects, sightSources } from "./view";

export function tick(game: GameState) {
  if (!game.active || game.ended) return;
  game.time++;
  if (game.time % YEAR === 0) ageCensus(game);
  if (game.opts.fieldStart) advanceResources(game);
  else if (forestryOn(game)) forestry(game);
  for (const p of game.towns()) {
    if (p.campPlaced === false) {
      const next = p.campPath?.shift();
      if (next !== undefined) for (const founder of p.people) founder.at = next;
    } else if (!p.out) economy(game, p);
  }
  if (game.opts.fieldStart) gatherParties(game);
  march(game);
  for (const realm of game.towns()) if (realm.campPlaced !== false) demography(game, realm);
  for (const realm of game.towns()) if (realm.campPlaced !== false) visitors(game, realm);
  capture(game);
  victory(game);
  for (const p of game.players.values()) {
    const sources = sightSources(game, p);
    survey(game, p, sources);
    const watchers = spotters(game, p);
    for (const a of game.parties)
      if (a.owner !== p.id && detects(game, p, a, sources, watchers)) {
        const tower = game
          .towns(p.id)
          .flatMap((t) => t.works)
          .some(
            (w) =>
              w.kind === "Watchtower" &&
              w.progress === 1 &&
              dist(w.at, a.at) <= 3,
          );
        p.seen.set(a.id, {
          at: a.at,
          time: game.time,
          types: tower ? game.types(a) : [],
        });
      }
  }
}
