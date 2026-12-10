import { route } from "../../world";
import { type GameState, type Realm } from "../state";
import { sightSources } from "../view";
import { passable } from "./territory";

export function survey(game: GameState, realm: Realm, sources = sightSources(game, realm)) {
  const current = new Set<string>();
  const added: [number, number][] = [];
  for (const source of sources) {
    const key = source.join(":");
    current.add(key);
    if (!realm.sightKeys.has(key)) added.push(source);
  }
  realm.sightKeys = current;
  return realm.known.mark(added);
}

export function marchPath(game: GameState, town: Realm, from: number, to: number, sea: boolean) {
  const realm = game.getRealm(town.id);
  survey(game, realm);
  return route(game.world, from, to, {
    sea,
    blocked: (at) => !passable(game, realm, at, sea),
    known: (at) => realm.known.has(at),
  });
}

export function marchCellOpen(game: GameState, realm: Realm, at: number, sea: boolean) {
  const ground = game.world.tiles.ground(at);
  return sea
    ? ground === "river" || ground === "bridge"
    : ground !== "river" && passable(game, realm, at);
}
