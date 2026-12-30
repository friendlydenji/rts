import { interruptFieldWork } from "../systems/gathering";
import { RESOURCE_GOOD } from "../../world/resources";
import { gunsEnabled, jobsOn } from "../../mapdefs";
import { marchPath } from "../systems/knowledge";
import {
  clearBuildArea,
  foundingCost,
  FREE,
  freeStart,
  holdName,
  resourcesAt,
  surroundings,
} from "../founding";
import { proportional } from "../../population";
import {
  cliff,
  FOUNDING_COST,
  FOUNDING_PEOPLE,
  inside,
  land,
  TOWN_SPACING,
} from "../../settlement";
import {
  cell,
  dist,
  emptyStock,
  GOODS,
  neighbors,
  TROOPS,
  xy,
} from "../../world";
import {
  type Action,
  choose,
  GameState,
  need,
  type Party,
  type Person,
  range,
  type Realm,
  uid,
} from "../state";
import { domain, occupiedCells, port } from "../systems/territory";
import { canSee, detects } from "../view";

export function dispatch(game: GameState, p: Realm, c: Action, at: number) {
  const kind =
    c.kind === "Mobilize"
      ? "Civilians"
      : choose(c.kind, ["Army", "Convoy", "Vessel", "Civilians"] as const);
  const mobilize = c.kind === "Mobilize";
  const all = c.job === "all" || mobilize;
  const job = all ? undefined : choose(c.job, jobsOn(game.world));
  const guns = gunsEnabled(game.world);
  const matches = (v: Person) =>
    game.adult(v) && (all || v.job === job) && (guns || v.job !== "Gunner");
  const eligible = p.people.filter(
    (v) =>
      matches(v) &&
      domain(game, p, v.at) &&
      ((kind !== "Army" && kind !== "Vessel") ||
        (v.trade === v.job && TROOPS.includes(v.job))),
  );
  const residents = new Set(eligible);
  const garrison = game.parties
    .filter(
      (a) =>
        a.owner === p.id &&
        domain(game, p, a.at) &&
        a.kind === "Army" &&
        !a.path.length,
    )
    .flatMap((a) =>
      a.people
        .filter(matches)
        .map((v) => ({ a, v })),
    );
  const includeGarrison = kind === "Army" || kind === "Vessel" || mobilize;
  const available = [
    ...eligible,
    ...(includeGarrison ? garrison.map((row) => row.v) : []),
  ];
  const number =
    c.n === "all"
      ? available.length
      : range(c.n, 1, Math.max(available.length, 1));
  const people = proportional(available, number);
  need(
    number > 0 && people.length === number,
    "Choose enough available adults.",
  );
  const food = range(c.food, 0, 999),
    water = range(c.water, 0, 999);
  const stock = emptyStock(),
    sea = kind === "Vessel";
  const wood = range(c.wood ?? 0, 0, 999),
    stone = range(c.stone ?? 0, 0, 999),
    seeds = range(c.seeds ?? 0, 0, 999);
  const boats = sea ? 1 : 0,
    carts = kind === "Convoy" && p.stock.carts >= 1 ? 1 : 0;
  if (sea)
    need(
      p.stock.boats >= 1 && game.built(p, "Boatyard"),
      "A completed boatyard and a boat are required.",
    );
  const start = sea ? port(game, p) : game.home(p);
  const path = marchPath(game, p, start, at, sea);
  need(
    path && path.length,
    "Choose a reachable destination away from the town centre.",
  );
  const a: Party = {
    id: uid(),
    name: kind === "Army" ? "Company" : kind,
    kind,
    town: game.home(p),
    owner: p.id,
    at: start,
    stock,
    people,
    path,
    mission: "March",
    target: "",
    destination: at,
    next: 0,
    hull: 100,
    exhaustion: 0,
    embarked: sea,
  };
  stock.carts = carts;
  need(
    p.stock.food >= food &&
      p.stock.water >= water &&
      p.stock.wood >= wood &&
      p.stock.stone >= stone &&
      p.stock.seeds >= seeds &&
      food + water + wood + stone + seeds <= game.capacity(a),
    "Insufficient stock or carrying space.",
  );
  stock.food = food;
  stock.water = water;
  stock.wood = wood;
  stock.stone = stone;
  stock.seeds = seeds;
  const sent = new Set(people);
  p.people = p.people.filter((v) => !sent.has(v));
  for (const v of people) if (residents.has(v) && v.load > 0) v.load = 0;
  if (includeGarrison)
    for (const source of new Set(
      garrison.filter((row) => sent.has(row.v)).map((row) => row.a),
    )) {
      const count = source.people.length;
      source.people = source.people.filter((v) => !sent.has(v));
      for (const good of GOODS) {
        const amount =
          (source.stock[good] * (count - source.people.length)) / count;
        stock[good] += amount;
        source.stock[good] -= amount;
      }
      if (!source.people.length) game.removeParty(source);
    }
  p.stock.food -= food;
  p.stock.water -= water;
  p.stock.boats -= boats;
  p.stock.carts -= carts;
  p.stock.wood -= wood;
  p.stock.stone -= stone;
  p.stock.seeds -= seeds;
  const expedition = [a];
  if (mobilize) {
    const soldiers = people.filter(
      (v) => v.trade === v.job && TROOPS.includes(v.trade),
    );
    if (soldiers.length === people.length) {
      a.kind = "Army";
      a.name = "Company";
    } else if (soldiers.length) {
      const armed = new Set(soldiers);
      const field: Party = {
        ...a,
        id: uid(),
        kind: "Army",
        name: "Company",
        people: soldiers,
        path: [...path],
        stock: emptyStock(),
      };
      a.people = people.filter((v) => !armed.has(v));
      for (const good of GOODS) {
        field.stock[good] = (a.stock[good] * soldiers.length) / people.length;
        a.stock[good] -= field.stock[good];
      }
      expedition.push(field);
    }
  }
  game.parties.push(...expedition);
  game.note(
    p,
    expedition.length === 2 ? "Adults mobilized." : a.name + " dispatched.",
    start,
  );
  return expedition.map((group) => group.id);
}
export function moveGroup(game: GameState, p: Realm, c: Action, at: number) {
  const ids = c.ids;
  need(
    Array.isArray(ids) && ids.length > 0 && ids.length <= 150,
    "Select between one and 150 formations.",
  );
  const armies: Party[] = [];
  const selectedCivilians = new Map<Realm, Map<number, Person[]>>();
  const groupSelections = new Map<string, Person[]>();
  for (const key of new Set(ids)) {
    if (typeof key === "string" && key.startsWith("residents:")) {
      const [, home, cell] = key.split(":");
      const town = game.villages.get(Number(home));
      const start = Number(cell);
      need(town && town.id === p.id && !town.out && inside(game.world, start) &&
        domain(game, town, start) && key === `residents:${game.home(town)}:${start}`,
        "Select your own residents.");
      const selected = town.people.filter((person) => person.at === start && game.adult(person));
      if (!selected.length) continue;
      const sites = selectedCivilians.get(town) ?? new Map<number, Person[]>();
      sites.set(start, selected);
      selectedCivilians.set(town, sites);
      groupSelections.set(key, selected);
      continue;
    }
    if (typeof key !== "string" || !key.startsWith("civil:")) {
      armies.push(game.army(p, key));
      continue;
    }
    const id = key.slice(6);
    const town = game
      .towns(p.id)
      .find((t) =>
        t.people.some(
          (v) => v.id === id && game.adult(v) && !domain(game, t, v.at),
        ),
      );
    need(town, "Select your own adults outside town.");
    const person = town.people.find((v) => v.id === id)!;
    const sites = selectedCivilians.get(town) ?? new Map<number, Person[]>();
    const people = sites.get(person.at) ?? [];
    people.push(person);
    sites.set(person.at, people);
    selectedCivilians.set(town, sites);
  }
  const enemy = game.parties.find(
    (a) => a.id === c.enemy && a.owner !== p.id && detects(game, p, a),
  );
  const enemyTown = game
    .towns()
    .find((t) => t.id !== p.id && domain(game, t, at));
  const engageTown = Boolean(
    enemyTown && enemyTown.id !== p.id && canSee(game, p, at),
  );
  const token = uid(),
    failures: string[] = [];
  for (const army of armies) {
    const ownTown = game
      .towns(p.id)
      .find(
        (t) =>
          domain(game, t, army.at) ||
          (army.kind === "Vessel" &&
            t.works.some(
              (w) =>
                w.kind === "Boatyard" && w.progress === 1 && w.port === army.at,
            )),
      );
    if (ownTown && army.kind !== "Civilians" && !game.opts.fieldStart) {
      failures.push(army.name + ": use March from the town.");
      continue;
    }
    const sea = army.kind === "Vessel";
    const combat = army.kind === "Army" || sea || (game.opts.fieldStart && army.kind === "Civilians");
    const dest =
      enemy && combat
        ? enemy.at
        : engageTown && combat
          ? game.home(enemyTown!)
          : at;
    let path = marchPath(game, p, army.at, dest, sea);
    const wall = game.wallWorks.get(dest);
    const attack = Boolean(
      combat &&
        (enemy ||
          engageTown ||
          (wall && wall.town.id !== p.id && canSee(game, p, dest))),
    );
    if (!path && attack) {
      const targets = engageTown
        ? enemyTown!.works
            .filter((w) => w.kind === "Gate" || w.kind === "Walls")
            .flatMap((w) => w.cells ?? [w.at])
            .flatMap(neighbors)
            .sort((a, b) => dist(a, army.at) - dist(b, army.at))
            .slice(0, 32)
        : neighbors(dest);
      for (const next of targets) {
        if (!inside(game.world, next)) continue;
        path = marchPath(game, p, army.at, next, sea);
        if (path) break;
      }
    }
    if (!path) {
      failures.push(army.name + ": no traversable route.");
      continue;
    }
    interruptFieldWork(army);
    army.path = path;
    army.pathSurvey = undefined;
    army.destination = dest;
    army.enemy = enemy && combat ? enemy.id : undefined;
    army.target = "";
    army.travelCredit = 0;
    army.mission = attack ? "Engage" : "March";
    army.marchGroup =
      army.kind === "Army" && armies.length > 1 ? token : undefined;
  }
  const replacements: Record<string, string> = {};
  for (const [town, sites] of selectedCivilians)
    for (const [start, people] of sites) {
      const attack = Boolean(game.opts.fieldStart && (enemy || engageTown));
      const destination = attack ? enemy?.at ?? game.home(enemyTown!) : at;
      let path = marchPath(game, town, start, destination, false);
      if (attack && !path?.length)
        for (const adjacent of neighbors(destination)) {
          path = marchPath(game, town, start, adjacent, false);
          if (path?.length) break;
        }
      if (!path?.length) {
        failures.push("Civilians: no traversable route.");
        continue;
      }
      const party: Party = {
        id: uid(),
        name: "Civilians",
        kind: "Civilians",
        owner: p.id,
        town: game.home(town),
        at: start,
        people,
        stock: emptyStock(),
        path,
        mission: attack ? "Engage" : "March",
        target: "",
        enemy: attack ? enemy?.id : undefined,
        destination,
        next: 0,
        hull: 100,
        exhaustion: 0,
        embarked: false,
      };
      const sent = new Set(people);
      town.people = town.people.filter((v) => !sent.has(v));
      for (const person of people) {
        person.load = 0;
        const gathered = person.gathering?.load;
        if (gathered) party.stock[RESOURCE_GOOD[gathered.kind]] += gathered.amount;
        if (person.harvestLoad) {
          party.stock.food += person.harvestLoad.food;
          party.stock[person.harvestLoad.kind] += person.harvestLoad.seed;
        }
        person.gathering = undefined;
        person.building = undefined;
        person.farming = undefined;
        person.harvestLoad = undefined;
        replacements["civil:" + person.id] = party.id;
      }
      game.parties.push(party);
    }
  for (const [key, people] of groupSelections) {
    const party = replacements["civil:" + people[0].id];
    if (party) replacements[key] = party;
  }
  return { notice: failures.join(" "), replacements };
}
export function found(game: GameState, p: Realm, c: Action, at: number) {
  const a = game.army(p, c.id);
  need(
    a.kind === "Civilians" &&
      a.at === at &&
      !a.path.length &&
      a.people.filter((v) => game.adult(v)).length >= FOUNDING_PEOPLE,
    "Bring at least four adults in a civilian expedition.",
  );
  need(
    game.towns().every((t) => dist(game.home(t), at) >= TOWN_SPACING) &&
      land(game.world, at) &&
      !occupiedCells(game).has(at),
    "Choose open land away from existing towns.",
  );
  const cost = foundingCost(game);
  need(
    a.stock.wood >= cost.wood && a.stock.stone >= cost.stone,
    `Carry ${cost.wood} wood and ${cost.stone} stone.`,
  );
  if (freeStart(game)) {
    const first = game.getRealm(p.id);
    need(
      (game.townWalls.get(first)?.cells.length ?? 0) > 0 && first.people.length >= FREE.people,
      `Found another fortress once your first is walled and has ${FREE.people} people.`,
    );
  }
  const name =
    String(c.name ?? "")
      .trim()
      .slice(0, 30) || (freeStart(game) ? holdName(game.world, at) : "Village " + (game.towns(p.id).length + 1));
  const resources = resourcesAt(at, name, surroundings(game.world, at, freeStart(game)));
  const town: Realm = {
    ...p,
    anchor: at,
    townName: name,
    resources,
    people: a.people,
    stock: a.stock,
    works: [],
    crops: [],
    guests: [],
    sick: 0,
    strain: 0,
    births: 0,
    ageDeaths: 0,
    gateOpen: true,
  };
  town.stock.wood -= cost.wood;
  town.stock.stone -= cost.stone;
  for (const v of town.people) {
    v.at = at;
    v.load = 0;
  }
  game.villages.set(at, town);
  game.owners.set(at, p.id);
  clearBuildArea(game, at);
  game.removeParty(a);
  game.note(p, name + " founded.", at);
  return { town: at };
}
export function form(game: GameState, p: Realm, c: Action) {
  const kind = choose(c.kind, ["Army", "Convoy", "Vessel"] as const),
    n = range(c.n, 1, Math.max(120, p.people.length));
  const job = choose(c.job ?? "Idle", jobsOn(game.world));
  const people = proportional(
    p.people.filter(
      (v) =>
        game.adult(v) &&
        (kind === "Convoy"
          ? v.job === "Idle"
          : v.job === job && v.trade === job && TROOPS.includes(job)),
    ),
    n,
  );
  need(
    people.length === n,
    kind === "Convoy"
      ? "A convoy needs idle adults."
      : "Choose enough fully trained troops of one branch.",
  );
  if (kind === "Vessel") {
    need(p.stock.boats >= 1, "Build a boat first.");
    p.stock.boats--;
  }
  const a: Party = {
    id: uid(),
    owner: p.id,
    town: game.home(p),
    name: kind === "Army" ? job + " company" : kind,
    kind,
    at: kind === "Vessel" ? port(game, p) : game.home(p),
    stock: emptyStock(),
    people,
    path: [],
    mission: "Hold",
    target: "",
    next: 0,
    hull: 100,
    exhaustion: 0,
    embarked: kind === "Vessel",
  };
  if (kind === "Convoy" && p.stock.carts >= 1) {
    a.stock.carts = 1;
    p.stock.carts--;
    a.name = "Wagon train";
  }
  game.parties.push(a);
  const sent = new Set(people);
  p.people = p.people.filter((v) => !sent.has(v));
  game.note(p, `${a.name} formed. Load food and water before departure.`, a.at);
}
