import { gunsEnabled } from "../../mapdefs";
import {
  DEATH_AGE,
  WARNING_AGE,
  ageStrength,
  rationFactor,
} from "../../population";
import { GENERATION, YEAR } from "../../world";
import { type Person, type Realm, GameState } from "../state";
import { domain } from "./territory";

export function demography(game: GameState, p: Realm) {
  const home = game.home(p);
  const census = game.time % YEAR === 0;
  const adults: Person[] = [];
  const due: Person[] = [];
  const record = (person: Person, inTown: boolean) => {
    if (inTown && person.homeTime < GENERATION) person.homeTime++;
    if (!census) return;
    if (inTown && game.adult(person)) {
      adults.push(person);
      if (person.homeTime >= GENERATION) due.push(person);
    }
  };
  for (const person of p.people) record(person, domain(game, p, person.at));
  for (const group of game.parties) {
    if (group.owner !== p.id) continue;
    const inTown =
      game.towns(p.id).find((t) => domain(game, t, group.at)) === p;
    if (!inTown) continue;
    for (const person of group.people) record(person, true);
  }
  if (!census) return;
  if (
    adults.length < 2 ||
    !due.length ||
    p.strain ||
    p.stock.food < 6 ||
    p.stock.water < 6
  )
    return;
  // Sample a distinct second parent without copying the population for each birth.
  const positions = new Map(adults.map((person, index) => [person, index]));
  for (const parent of due) {
    const i = Math.floor(game.rng() * (adults.length - 1));
    const partner = adults[i >= positions.get(parent)! ? i + 1 : i];
    const child = game.person(home, 0);
    child.parents = [parent.id, partner.id];
    child.trait = game.rng() < 0.5 ? parent.trait : partner.trait;
    parent.homeTime -= GENERATION;
    p.people.push(child);
  }
  p.births += due.length;
  game.note(p, `Annual census: ${due.length} births.`);
}
export function rationUnits(game: GameState, people: readonly Person[]) {
  const year = game.year;
  return people.reduce(
    (sum, person) => sum + rationFactor(year - person.cohort.born),
    0,
  );
}
export function ageCensus(game: GameState) {
  const year = game.year;
  const alive = (person: Person) => year - person.cohort.born < DEATH_AGE;
  const warned = (people: readonly Person[]) =>
    people.filter((person) => year - person.cohort.born === WARNING_AGE).length;
  for (const realm of game.towns()) {
    const previous = realm.people.length;
    realm.people = realm.people.filter(alive);
    const deaths = previous - realm.people.length;
    realm.ageDeaths += deaths;
    if (deaths) game.note(realm, `Old age: ${deaths} residents died.`);
    const warning = warned(realm.people);
    if (warning)
      game.note(
        realm,
        `${warning} residents reached 80. Their cohort has five years left.`,
      );
    for (const guest of realm.guests) {
      if (guest.people) {
        guest.people = guest.people.filter(alive);
        guest.count = guest.people.length;
      }
    }
    realm.guests = realm.guests.filter(
      (guest) => !guest.people || guest.people.length > 0,
    );
  }
  for (const group of [...game.parties]) {
    const realm = game.getRealm(group.owner);
    const previous = group.people.length;
    group.people = group.people.filter(alive);
    const deaths = previous - group.people.length;
    realm.ageDeaths += deaths;
    if (deaths)
      game.note(realm, `${group.name}: ${deaths} died of old age.`, group.at);
    if (!group.people.length) {
      game.removeParty(group);
      continue;
    }
    const warning = warned(group.people);
    if (warning)
      game.note(
        realm,
        `${group.name}: ${warning} reached 80. Replace them within five years.`,
        group.at,
      );
  }
}
export function combatPower(game: GameState, people: readonly Person[]) {
  const year = game.year;
  const guns = gunsEnabled(game.world);
  return people.reduce(
    (power, person) =>
      power +
      ageStrength(year - person.cohort.born) *
        (guns && person.job === "Gunner" ? 1.8 : person.job === "Cavalry" ? 1.4 : 1) *
        (person.trait === "Dexterous" ? 1.15 : 1),
    0,
  );
}
