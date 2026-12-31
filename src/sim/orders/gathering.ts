import { cliff, land } from "../../settlement";
import { dist, route } from "../../world";
import { RESOURCE_JOB } from "../../world/resources";
import { resourcesAt, surroundings } from "../founding";
import { need, range, type Action, type GameState, type Gathering, type Party, type Person, type Realm } from "../state";
import { resourceAmount, resourceAt, resourcesNear } from "../systems/resources";
import { interruptFieldWork } from "../systems/gathering";
import { domain, occupiedCells } from "../systems/territory";
import { canSee } from "../view";
import type { OrderContext } from "./context";

function campPosition(p: Realm) {
  return p.people[0]?.at;
}

function selected(game: GameState, realm: Realm, c: Action) {
  const ids = c.ids;
  need(Array.isArray(ids) && ids.length > 0 && ids.length <= 150 && ids.every(id => typeof id === "string"), "Select your own people.");
  const towns = game.towns(realm.id);
  const people = new Map<Person, Realm>();
  const parties = new Map<Party, Realm>();
  for (const id of new Set<string>(ids)) {
    if (id.startsWith("residents:")) {
      const [, home, cell] = id.split(":");
      const town = towns.find(t => game.home(t) === Number(home));
      if (!town || !domain(game, town, Number(cell))) continue;
      for (const person of town.people)
        if (person.at === Number(cell) && game.adult(person)) people.set(person, town);
    } else if (id.startsWith("civil:")) {
      for (const town of towns) {
        const person = town.people.find(v => v.id === id.slice(6) && game.adult(v));
        if (person) people.set(person, town);
      }
    } else {
      const party = game.parties.find(p => p.id === id && p.owner === realm.id && !p.embarked && p.kind !== "Vessel");
      const town = party && towns.find(t => game.home(t) === party.town);
      if (party && town) parties.set(party, town);
    }
  }
  const count = c.n === undefined ? people.size : range(c.n, 1, Math.max(1, people.size));
  const priority = (person: Person) => {
    if (person.job === "Idle") return 0;
    const hasFieldOrder = person.gathering || person.building !== undefined || person.farming !== undefined;
    return hasFieldOrder ? 2 : 1;
  };
  const workers = [...people].sort(([a], [b]) => priority(a) - priority(b)).slice(0, count);
  return { people: workers, parties };
}

export const gatheringOrders = {
  campMove({ game, p, at }: OrderContext) {
    const from = campPosition(p), target = at();
    need(p.campPlaced === false && from !== undefined, "Select your founders.");
    const path = route(game.world, from, target, {
      blocked: cell => game.barriers.has(cell) || cliff(game.world, cell),
    });
    need(path, "Choose reachable ground for your founders.");
    p.campPath = path;
  },
  placeCamp({ game, p, at }: OrderContext) {
    const from = campPosition(p), target = at();
    need(p.campPlaced === false && from !== undefined, "Your tent is already in place.");
    const ground = game.world.tiles.ground(target);
    const dry = game.world.tiles.depth[target] === 0;
    need(
      dist(from, target) <= 3 && dry && (ground === "meadow" || ground === "field") && land(game.world, target) && !cliff(game.world, target) &&
        (target === game.home(p) || !occupiedCells(game).has(target)) &&
        game.towns().every(town => town === p || dist(game.home(town), target) >= 24) &&
        route(game.world, from, target, { blocked: cell => game.barriers.has(cell) || cliff(game.world, cell) }),
      "Choose open ground within three spaces of your founders and away from other settlements.",
    );
    const nearby = resourcesNear(game, target, 48);
    const reachable = new Map<number, boolean>();
    const routeTo = (cell: number) => {
      if (!reachable.has(cell)) reachable.set(cell, Boolean(route(game.world, target, cell, {
        blocked: point => game.barriers.has(point) || cliff(game.world, point),
      })));
      return reachable.get(cell);
    };
    for (const kind of ["wood", "forage", "water"] as const)
      need(nearby.some(node => node.kind === kind && routeTo(node.access)), "Choose a camp with reachable wood, wild food and fresh water.");
    const previous = game.home(p);
    game.villages.delete(previous);
    game.owners.set(target, p.id);
    game.villages.set(target, p);
    p.anchor = target;
    p.campPlaced = true;
    p.campPath = undefined;
    p.resources = resourcesAt(target, p.townName ?? game.world.sites[p.site]?.name ?? "Camp", surroundings(game.world, target, true));
    for (const person of p.people) person.at = target;
    game.note(p, "Your starting tent is ready to receive supplies.", target);
    return { town: target };
  },
  workSite({ game, realm, c, at }: OrderContext) {
    need(game.opts.fieldStart, "Choose a construction site.");
    const target = at();
    const site = game.towns(realm.id).find(town =>
      town.works.some(work => work.progress < 1 && (work.at === target || work.cells?.includes(target))));
    const work = site?.works.find(work => work.progress < 1 && (work.at === target || work.cells?.includes(target)));
    need(site && work, "Choose unfinished construction belonging to your town.");
    const selection = selected(game, realm, c);
    const position = work.workerAt ?? work.at;
    const accessible = (from: number) => route(game.world, from, position, {
      blocked: cell => game.barriers.has(cell) || cliff(game.world, cell),
    });
    let assigned = 0;
    for (const [person, town] of selection.people) {
      if (town !== site || !accessible(person.at)) continue;
      person.job = "Builder";
      person.farming = undefined;
      person.building = work.at;
      assigned++;
    }
    for (const [party, town] of selection.parties) {
      if (town !== site || !accessible(party.at)) continue;
      interruptFieldWork(party);
      party.building = work.at;
      party.path = [];
      party.destination = work.at;
      party.mission = "Hold";
      party.target = "";
      party.enemy = undefined;
      party.marchGroup = undefined;
      assigned += party.people.length;
    }
    need(assigned, "Select adults with a route from this town.");
    return { notice: "Construction work assigned.", replacements: {} };
  },
  workField({ game, realm, c, at }: OrderContext) {
    need(game.opts.fieldStart, "Choose a field.");
    const target = at();
    const site = game.towns(realm.id).find(town => town.crops.some(crop => crop.at === target));
    need(site, "Choose one of your sown fields.");
    const selection = selected(game, realm, c);
    const accessible = (from: number) => route(game.world, from, target, {
      blocked: cell => game.barriers.has(cell) || cliff(game.world, cell),
    });
    let assigned = 0;
    for (const [person, town] of selection.people) {
      if (town !== site || !accessible(person.at)) continue;
      person.job = "Farmer";
      person.building = undefined;
      person.farming = target;
      assigned++;
    }
    for (const [party, town] of selection.parties) {
      if (town !== site || !accessible(party.at)) continue;
      interruptFieldWork(party);
      party.farming = target;
      party.path = [];
      party.destination = target;
      party.mission = "Hold";
      party.target = "";
      party.enemy = undefined;
      party.marchGroup = undefined;
      assigned += party.people.length;
    }
    need(assigned, "Select adults with a route from this town.");
    return { notice: "Field work assigned.", replacements: {} };
  },
  gather({ game, realm, c }: OrderContext) {
    need(game.opts.fieldStart && typeof c.node === "string", "Choose a resource point.");
    const node = resourceAt(game, c.node);
    need(node && (realm.known.has(node.at) || realm.known.has(node.access) || canSee(game, realm, node.access)), "Choose a discovered resource point.");
    need(resourceAmount(game, node) > 0, "This resource point is empty. Choose another.");
    const { people, parties } = selected(game, realm, c);
    const blocked = (cell: number) => game.barriers.has(cell) || cliff(game.world, cell);
    const checked = new Map<number, Map<Realm, boolean>>();
    const reachable = (from: number, town: Realm) => {
      const locations = checked.get(from) ?? new Map<Realm, boolean>();
      checked.set(from, locations);
      if (!locations.has(town)) locations.set(town, town.campPlaced !== false &&
        Boolean(route(game.world, from, node.access, { blocked })) &&
        Boolean(route(game.world, node.access, game.home(town), { blocked })));
      return locations.get(town);
    };
    const start = (old?: Gathering): Gathering => ({ node: node.id, load: old?.load });
    let assigned = 0;
    const job = RESOURCE_JOB[node.kind];
    for (const [person, town] of people) {
      if (!reachable(person.at, town)) continue;
      person.startingSkill[job] ??= person.trade === "Idle" ? 8 : 5;
      person.job = job;
      person.building = undefined;
      person.farming = undefined;
      person.gathering = start(person.gathering);
      assigned++;
    }
    for (const [party, town] of parties) {
      if (!reachable(party.at, town)) continue;
      const order = start(party.gathering);
      party.gathering = undefined;
      interruptFieldWork(party);
      party.gathering = order;
      party.path = [];
      party.destination = node.at;
      party.mission = "Hold";
      party.target = "";
      party.enemy = undefined;
      party.marchGroup = undefined;
      assigned += party.people.length;
    }
    need(assigned > 0, "No selected adults have a tent and a route to this resource point.");
    return { notice: "Gathering order assigned.", replacements: {} };
  },
};
