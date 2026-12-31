import { ageStrength } from "../../population";
import { RESOURCE_GOOD, RESOURCE_JOB, type ResourceKind } from "../../world/resources";
import { cliff } from "../../settlement";
import { climate, dist, route, type Good, type Job } from "../../world";
import { efficiency, stockAdd, type GameState, type Gathering, type Party, type Person, type Realm } from "../state";
import { moveWorker } from "./economy";
import { resourceAmount, resourceAt, resourcesNear, takeResource } from "./resources";

const rates: Record<ResourceKind, number> = {
  wood: 2, forage: 3, fish: 3.5, water: 4, stone: 1.5,
};

export function dropOff(game: GameState, town: Realm, good: Good) {
  if (good === "food") {
    const granary = town.works.find(work => work.kind === "Granary" && work.progress === 1);
    if (granary) return granary.at;
  }
  return game.home(town);
}

export function assignSource(game: GameState, town: Realm, person: Person) {
  const home = game.home(town);
  const node = resourcesNear(game, home, 64)
    .filter(site => RESOURCE_JOB[site.kind] === person.job && resourceAmount(game, site) > 0)
    .sort((a, b) => dist(home, a.access) - dist(home, b.access) || a.at - b.at)
    .find(site => route(game.world, person.at, site.access, {
      blocked: cell => game.barriers.has(cell) || cliff(game.world, cell),
    }));
  person.gathering = node
    ? { node: node.id, load: person.gathering?.load, auto: true }
    : { node: "", depleted: true, auto: true, load: person.gathering?.load };
}

export function gatherAt(
  game: GameState, town: Realm, mover: { at: number }, task: Gathering, effort: number, cap: number,
) {
  const node = task.node ? resourceAt(game, task.node) : undefined;
  const markEmpty = () => {
    if (task.depleted) return;
    task.depleted = true;
    if (node && !task.auto) game.note(town, "Gathering point empty. Choose another resource point.", node.at);
  };
  if (task.node && (!node || resourceAmount(game, node) <= 0)) markEmpty();
  if (task.load) {
    const good = RESOURCE_GOOD[task.load.kind];
    const destination = dropOff(game, town, good);
    if (mover.at !== destination) moveWorker(game, mover, destination);
    else {
      const delivered = Math.min(task.load.amount, Math.max(0, cap - town.stock[good]));
      stockAdd(town.stock, good, delivered);
      task.load.amount -= delivered;
      if (task.load.amount <= 1e-9) task.load = undefined;
    }
    return true;
  }
  if (!node || task.depleted) return false;
  if (effort <= 0) return false;
  if (mover.at !== node.access) {
    moveWorker(game, mover, node.access);
    return true;
  }
  const weather = climate(game.world, node.access, game.time);
  const modifier = node.kind === "water" && weather === "Drought" ? 0.6 :
    node.kind === "fish" && (weather === "Storm" || weather === "Blizzard") ? 0.35 : 1;
  const amount = takeResource(game, node, rates[node.kind] * effort * modifier);
  if (amount > 0) task.load = { kind: node.kind, amount };
  if (resourceAmount(game, node) <= 0) markEmpty();
  return amount > 0;
}

export function partyEffort(game: GameState, people: readonly Person[], job: Job) {
  return people.reduce((sum, person) => sum + ageStrength(game.year - person.cohort.born) *
    (person.trade === job ? 1 : person.job === job ? efficiency(person) : 0.45), 0);
}

export function gatherParties(game: GameState) {
  for (const party of game.parties) {
    const task = party.gathering;
    const town = task && party.town !== undefined ? game.villages.get(party.town) : undefined;
    if (!task || !town || town.id !== party.owner || town.out) continue;
    const node = resourceAt(game, task.node);
    const effort = node ? partyEffort(game, party.people, RESOURCE_JOB[node.kind]) : 0;
    const cap = game.built(town, "Granary") ? Infinity : Math.max(12, town.people.length * 2);
    gatherAt(game, town, party, task, effort, cap);
    for (const person of party.people) person.at = party.at;
  }
}

export function interruptFieldWork(party: Party) {
  const load = party.gathering?.load;
  if (load) party.stock[RESOURCE_GOOD[load.kind]] += load.amount;
  if (party.harvestLoad) {
    party.stock.food += party.harvestLoad.food;
    party.stock[party.harvestLoad.kind] += party.harvestLoad.seed;
  }
  party.harvestLoad = undefined;
  party.gathering = undefined;
  party.building = undefined;
  party.farming = undefined;
}
