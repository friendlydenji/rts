import { ageStrength, proportionalSurvivors } from "../../population";
import { gunsEnabled } from "../../mapdefs";
import { climate, dist, GOODS, neighbors, stepOpen, stepSeconds } from "../../world";
import { type Party, type Realm, GameState } from "../state";
import { detects } from "../view";
import { CONCEALMENT, guerrillaOn, hidden } from "../concealment";
import { dropUnsuppliedMember } from "../service-summary";
import { combatPower, rationUnits } from "./demography";
import { marchCellOpen, marchPath, survey } from "./knowledge";
import { territoryChanged } from "./territory";

const ranged = (game: GameState, a: Party) => {
  const guns = gunsEnabled(game.world);
  return a.people.some((m) => m.job === "Archer" || (guns && m.job === "Gunner"));
};

/** Damage of one blow, carrying any fraction left over from the last. */
function blow(game: GameState, a: Party, carry: number, surprise: boolean) {
  const power = combatPower(game, a.people) * (a.exhaustion > 30 ? 0.5 : 1);
  const strength =
    a.people.reduce((sum, person) => sum + ageStrength(game.year - person.cohort.born), 0) / a.people.length;
  return Math.max(strength, power / 6) * (surprise ? CONCEALMENT.strike : 1) + carry;
}

/** Every hidden enemy in reach strikes the instant `mover` arrives, before the six-second combat round. */
function ambush(game: GameState, mover: Party) {
  for (const b of [...game.parties]) {
    if (b.owner === mover.owner || b.kind === "Convoy" || b.kind === "Civilians" || !hidden(game, b)) continue;
    const far = ranged(game, b);
    if (!far && (b.kind === "Vessel") !== (mover.kind === "Vessel")) continue;
    if (dist(b.at, mover.at) > (far ? 2 : 1)) continue;
    const damage = blow(game, b, 0, true), casualties = Math.floor(damage + 1e-9);
    b.exposedUntil = game.time + CONCEALMENT.exposedSeconds;
    b.attack = { target: mover.id, remainder: Math.max(0, damage - casualties) };
    game.note(game.getRealm(b.owner), `${b.name} ambushed ${mover.name}.`, b.at);
    game.note(game.getRealm(mover.owner), `${mover.name} was ambushed.`, mover.at);
    mover.people = proportionalSurvivors(mover.people, casualties);
    if (!mover.people.length) {
      game.note(game.getRealm(mover.owner), mover.name + " lost.", mover.at);
      game.removeParty(mover);
      return;
    }
  }
}

function replan(game: GameState, realm: Realm, party: Party, sea: boolean) {
  const goal = party.path.at(-1);
  const next = goal === undefined ? null : marchPath(game, realm, party.at, goal, sea);
  if (next) {
    party.path = next;
    return;
  }
  party.path = [];
  party.destination = undefined;
  game.note(realm, `${party.name} found no route to its destination.`, party.at);
}

export function march(game: GameState) {
  const traces = new Map<Party, number[]>();
  for (const a of [...game.parties]) {
    const p = game.getRealm(a.owner);
    const visited = [a.at];
    if (a.marchGroup) traces.set(a, visited);
    if (p.out || !game.parties.includes(a)) continue;
    if (a.dive && game.time >= a.dive.due) {
      const target = game.parties.find((v) => v.id === a.dive!.target);
      delete a.dive;
      if (target && dist(a.at, target.at) <= 1) {
        if (game.rng() < 0.65) {
          target.hull -= 50;
          game.note(p, "Divers damaged an enemy hull.", target.at);
          if (target.hull <= 0) game.removeParty(target);
        } else
          game.note(
            game.getRealm(target.owner),
            "Divers sighted beside the vessel.",
            target.at,
          );
      } else game.note(p, "The vessel moved out of reach.");
    }
    const sea = a.kind === "Vessel";
    const enemy = game.parties.find(
      (b) => b.id === a.enemy && detects(game, p, b),
    );
    if (enemy && enemy.at !== a.destination) {
      const path = marchPath(game, p, a.at, enemy.at, sea);
      if (path) {
        a.path = path;
        a.pathSurvey = undefined;
        a.destination = enemy.at;
      }
    }
    if (a.mission === "Escort") {
      const target = game.parties.find((b) => b.id === a.target);
      if (
        target &&
        dist(a.at, target.at) > 1 &&
        target.at !== a.escortDestination
      ) {
        a.path = marchPath(game, p, a.at, target.at, sea) ?? [];
        a.escortDestination = target.at;
        a.pathSurvey = undefined;
      }
    }
    if (a.path.length && game.time >= a.next) {
      let credit = (a.travelCredit ?? 0) + 1;
      let traveled = false;
      // Close to enemy formations, keep movement granular for sighting and combat.
      // Hidden enemies do not count unless this realm can make them out.
      const nearby = game.parties.some(
        (other) =>
          other.owner !== a.owner &&
          dist(a.at, other.at) <= 24 &&
          (!hidden(game, other) || detects(game, p, other)),
      );
      let lost = false;
      const open = (at: number) => marchCellOpen(game, p, at, sea);
      const knownOpen = (at: number) => !p.known.has(at) || open(at);
      if (a.pathSurvey !== p.known.version) {
        let from = a.at;
        const obstructed = a.path.some((to) => {
          const clear = stepOpen(from, to, knownOpen);
          from = to;
          return !clear;
        });
        if (obstructed) replan(game, p, a, sea);
        a.pathSurvey = p.known.version;
      }
      while (a.path.length) {
        const next = a.path[0],
          weather = climate(game.world, a.at, game.time);
        if (!stepOpen(a.at, next, open)) {
          survey(game, p);
          replan(game, p, a, sea);
          a.pathSurvey = p.known.version;
          break;
        }
        const cost = stepSeconds(
          game.world,
          a.at,
          next,
          sea,
          weather,
          a.exhaustion > 30,
          true,
          a.guerrilla ? { people: a.people.length, convoy: a.kind === "Convoy" } : undefined,
        );
        if (credit + 1e-9 < cost) break;
        credit -= cost;
        a.at = next;
        visited.push(next);
        a.path.shift();
        traveled = true;
        if (guerrillaOn(game)) {
          ambush(game, a);
          if (!game.parties.includes(a)) {
            lost = true;
            break;
          }
        }
        if (nearby) {
          credit = 0;
          break;
        }
      }
      if (lost) continue;
      a.travelCredit = a.path.length ? credit : 0;
      if (traveled && !a.path.length && a.destination !== undefined && a.mission !== "Escort")
        game.note(p, `${a.name} arrived.`, a.at);
    }
    if (game.time % 10 === 0) {
      const n = rationUnits(game, a.people) * 0.12,
        short = a.stock.food < n || a.stock.water < n * 1.3;
      a.stock.food = Math.max(0, a.stock.food - n);
      a.stock.water = Math.max(0, a.stock.water - n * 1.3);
      a.exhaustion = short ? a.exhaustion + 10 : Math.max(0, a.exhaustion - 10);
      if (a.exhaustion >= 100) {
        dropUnsuppliedMember(a);
        a.exhaustion = 75;
        if (!a.people.length) {
          game.removeParty(a);
          continue;
        }
      }
    }
  }
  for (const [a, track] of traces) {
    if (!game.parties.includes(a) || !a.marchGroup) continue;
    for (const [b, other] of traces) {
      if (
        b === a ||
        b.owner !== a.owner ||
        b.marchGroup !== a.marchGroup ||
        !game.parties.includes(b)
      )
        continue;
      if (!other.some((at) => track.includes(at))) continue;
      // The leading company survives and continues along its remaining route.
      const keep = a.path.length <= b.path.length ? a : b,
        join = keep === a ? b : a;
      keep.people = keep.people.concat(join.people);
      for (const k of GOODS) keep.stock[k] += join.stock[k];
      keep.exhaustion = Math.max(keep.exhaustion, join.exhaustion);
      keep.guerrilla = Boolean(keep.guerrilla && join.guerrilla);
      if (game.getRealm(a.owner).command === join.id)
        game.getRealm(a.owner).command = keep.id;
      game.removeParty(join);
      game.note(game.getRealm(a.owner), "Companies joined.", keep.at);
      if (join === a) break;
    }
  }
  if (game.time % 6 !== 0) return;
  for (const army of game.parties) {
    if (army.kind !== "Army" || army.mission !== "Engage") continue;
    const town = game.villages.get(army.destination ?? -1);
    const wall = neighbors(army.at)
      .map((at) => game.wallWorks.get(at))
      .find(
        (v) =>
          v &&
          v.town.id !== army.owner &&
          (v.town === town || v.work.cells?.includes(army.destination ?? -1)),
      );
    if (!wall) continue;
    wall.work.hp = (wall.work.hp ?? 60) - combatPower(game, army.people);
    if (wall.work.hp > 0) continue;
    wall.town.works = wall.town.works.filter((w) => w !== wall.work);
    territoryChanged(game);
    army.path =
      marchPath(game, game.getRealm(army.owner), army.at, army.destination!, false) ??
      [];
  }
  const losses = new Map<Party, number>();
  for (const a of game.parties) {
    if (a.kind === "Convoy" || a.kind === "Civilians") continue;
    const far = ranged(game, a);
    const b = game.parties.find(
      (v) =>
        v.owner !== a.owner &&
        (far || (v.kind === "Vessel") === (a.kind === "Vessel")) &&
        dist(a.at, v.at) <= (far ? 2 : 1),
    );
    if (b) {
      // The first blow of an engagement from hiding lands harder, and shows the attacker.
      const surprise = hidden(game, a) && a.attack?.target !== b.id;
      if (surprise) a.exposedUntil = game.time + CONCEALMENT.exposedSeconds;
      const carry = a.attack?.target === b.id ? a.attack.remainder : 0;
      const damage = blow(game, a, carry, surprise);
      const casualties = Math.floor(damage + 1e-9);
      a.attack = {
        target: b.id,
        remainder: Math.max(0, damage - casualties),
      };
      if (casualties) losses.set(b, (losses.get(b) ?? 0) + casualties);
    } else a.attack = undefined;
  }
  for (const [a, n] of losses) {
    a.people = proportionalSurvivors(a.people, n);
    if (!a.people.length) {
      game.note(game.getRealm(a.owner), a.name + " lost.", a.at);
      game.removeParty(a);
    }
  }
}
