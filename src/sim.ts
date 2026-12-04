import {
  buildingCost,
  checkPlacement,
  cliff,
  enclosure,
  FOUNDING_COST,
  FOUNDING_PEOPLE,
  inside,
  land,
  TOWN_SPACING,
  type Placement,
} from "./settlement";
import { randomUUID, randomInt } from "node:crypto";
import {
  BUILDINGS,
  CAPITAL_HOLD,
  COST,
  MATCH_MINUTES,
  GENERATION,
  TRAINING_STEP,
  TOWN_RADIUS,
  REGISTER_SIZE,
  GOODS,
  JOBS,
  MODES,
  SEASON,
  seasonAt,
  SIZE,
  stepSeconds,
  MAP_SIZES,
  TEMPLATES,
  TROOPS,
  YEAR,
  cell,
  climate,
  dist,
  emptyStock,
  makeWorld,
  neighbors,
  policy,
  random,
  route,
  xy,
} from "./world";
import type { Building, Good, Job, Stock, World } from "./world";
import {
  ADULT_AGE,
  WARNING_AGE,
  DEATH_AGE,
  ageStrength,
  rationFactor,
  cohortCounts,
  proportional,
  type Cohort,
} from "./population";

type Person = {
  id: string;
  cohort: Cohort;
  homeTime: number;
  startingSkill: Partial<Record<Job, number>>;
  job: Job;
  trade: Job;
  practice: Partial<Record<Job, number>>;
  trait: string;
  parents: string[];
  at: number;
  load: number;
};
type Crop = {
  at: number;
  kind: "seeds" | "rye";
  quantity: number;
  growth: number;
};
type Works = Placement & { stock: Stock; port?: number; workerAt?: number };
type Mission = "Hold" | "March" | "Engage" | "Escort" | "Return";
type Party = {
  id: string;
  name: string;
  kind: "Army" | "Convoy" | "Vessel" | "Civilians";
  owner: string;
  town?: number;
  marchGroup?: string;
  destination?: number;
  enemy?: string;
  at: number;
  people: Person[];
  stock: Stock;
  path: number[];
  mission: Mission;
  target: string;
  exhaustion: number;
  next: number;
  travelCredit?: number;
  escortDestination?: number;
  hull: number;
  scoutReady?: number;
  dive?: { target: string; due: number };
  embarked: boolean;
  attack?: { target: string; remainder: number };
};
type Guest = {
  id: string;
  count: number;
  special: string;
  origin?: string;
  people?: Person[];
  phase: "approach" | "gate" | "admitted" | "return";
  due: number;
  inspected: boolean;
  report: string;
  year: number;
  merchant?: boolean;
};
type Report = { time: number; text: string; at?: number };
type Realm = {
  id: string;
  name: string;
  site: number;
  anchor?: number;
  townName?: string;
  resources?: World["sites"][number];
  out: boolean;
  connected: boolean;
  people: Person[];
  stock: Stock;
  works: Works[];
  crops: Crop[];
  guests: Guest[];
  reports: Report[];
  seen: Map<string, { at: number; time: number; types: string[] }>;
  offered: number;
  year: number;
  score: number;
  held: number;
  tech: boolean;
  sick: number;
  strain: number;
  harvest: number;
  gateOpen: boolean;
  workshop: "guns" | "carts";
  births: number;
  ageDeaths: number;
  command: string;
  cycles: number;
};
export type Options = {
  mode: string;
  template: string;
  population: number;
  seed: number;
  minutes: number;
  solo: boolean;
  mapSize: number;
};
export type Action = { op: string; [key: string]: unknown };
const uid = () => randomUUID();
const range = (v: unknown, min: number, max: number) => {
  if (typeof v !== "number" || !Number.isSafeInteger(v) || v < min || v > max)
    throw Error("Value outside permitted range.");
  return v;
};
const choose = <T extends string>(v: unknown, values: readonly T[]): T => {
  if (!values.includes(v as T)) throw Error("Invalid selection.");
  return v as T;
};
function need(ok: unknown, message: string): asserts ok {
  if (!ok) throw Error(message);
}
const SP = {
  "Rye seed": "rye",
  "Breeding ewes": "sheep",
  "Workshop design": "tech",
  "Gifted settler": "trait",
  Fever: "sick",
  Informant: "spy",
} as const;
export function efficiency(p: Person) {
  if (p.job === p.trade) return 1;
  const start = p.startingSkill[p.job] ?? (p.trade === "Idle" ? 8 : 5);
  const gains = Math.floor((p.practice[p.job] ?? 0) / TRAINING_STEP);
  return Math.min(10, start + gains) / 10;
}
function stockAdd(s: Stock, k: Good, n: number) {
  s[k] = Math.max(0, s[k] + n);
}
export class Game {
  world: World;
  opts: Options;
  time = 0;
  active = false;
  ended = false;
  winner = "";
  host = "";
  players = new Map<string, Realm>();
  parties: Party[] = [];
  private villages = new Map<number, Realm>();
  private townWalls = new Map<Realm, { cells: number[]; opening?: number }>();
  private regionCells = new Map<Realm, Set<number>>();
  private gates = new Map<number, string>();
  private barriers = new Map<number, Realm>();
  private wallWorks = new Map<number, { town: Realm; work: Works }>();
  owners = new Map<number, string>();
  capitalOwner = "";
  streak = 0;
  sieges = new Map<number, { owner: string; since: number }>();
  rng: () => number;
  private cohorts = new Map<number, Cohort>();
  get year() {
    return Math.floor(this.time / YEAR);
  }
  constructor(o: Partial<Options> = {}, rng?: () => number) {
    this.opts = {
      mode: choose(o.mode ?? MODES[0], MODES),
      template: choose(o.template ?? TEMPLATES[0], TEMPLATES),
      population: range(o.population ?? 24, 8, 120),
      minutes: o.minutes ?? 80,
      solo: o.solo === true,
      mapSize: o.mapSize ?? MAP_SIZES[0],
      seed: range(o.seed ?? randomInt(1000000), 0, 2147483647),
    };
    need(
      MATCH_MINUTES.some((n) => n === this.opts.minutes),
      "Invalid campaign time limit.",
    );
    need(
      MAP_SIZES.some((size) => size === this.opts.mapSize),
      "Invalid map size.",
    );
    this.world = makeWorld(
      this.opts.seed,
      this.opts.template,
      this.opts.mapSize,
    );
    this.rng = rng ?? random(randomInt(0x7fffffff));
  }
  person(at: number, age = ADULT_AGE): Person {
    const born = this.year - age;
    let cohort = this.cohorts.get(born);
    if (!cohort) {
      cohort = { born };
      this.cohorts.set(born, cohort);
    }
    return {
      id: uid(),
      cohort,
      homeTime: 0,
      startingSkill: {},
      job: "Idle",
      trade: "Idle",
      practice: {},
      trait: "Ordinary",
      parents: [],
      at,
      load: 0,
    };
  }
  add(id: string, name: string) {
    need(
      !this.active &&
        this.players.size <
          (this.opts.solo
            ? 1
            : this.opts.mapSize === MAP_SIZES[0]
              ? 2
              : this.opts.mapSize === MAP_SIZES[1]
                ? 4
                : 8),
      "Room is full or already started.",
    );
    const p: Realm = {
      id,
      name: name.trim().slice(0, 22) || "Settler",
      site: -1,
      out: false,
      connected: true,
      people: [],
      stock: emptyStock(),
      works: [],
      crops: [],
      guests: [],
      reports: [],
      seen: new Map(),
      offered: 0,
      year: 0,
      score: 0,
      held: 0,
      tech: false,
      sick: 0,
      strain: 0,
      harvest: 70,
      gateOpen: true,
      workshop: "guns",
      births: 0,
      ageDeaths: 0,
      command: "",
      cycles: 0,
    };
    this.players.set(id, p);
    if (!this.host) this.host = id;
    return p;
  }
  home(p: Realm) {
    return p.anchor ?? this.world.sites[p.site].at;
  }
  towns(owner?: string) {
    return [...this.villages.values()].filter(
      (t) => !t.out && (owner === undefined || t.id === owner),
    );
  }
  private domain(p: Realm, at: number) {
    const cells = this.regionCells.get(p);
    return cells ? cells.has(at) : dist(this.home(p), at) <= this.townRadius(p);
  }
  private territoryChanged() {
    this.barriers.clear();
    this.gates.clear();
    this.wallWorks.clear();
    this.townWalls.clear();
    this.regionCells.clear();
    this.pathsToWork.clear();
    const towns = this.towns();
    const closed = new Map<string, Set<number>>();
    for (const town of towns) {
      const loop = closed.get(town.id) ?? new Set<number>();
      closed.set(town.id, loop);
      for (const work of town.works) {
        if (work.progress !== 1 || !work.cells) continue;
        if (work.kind === "Gate") {
          loop.add(work.at);
          this.gates.set(work.at, town.id);
          this.wallWorks.set(work.at, { town, work });
        }
        if (work.kind !== "Walls") continue;
        for (const at of work.cells) {
          this.barriers.set(at, town);
          this.wallWorks.set(at, { town, work });
          loop.add(at);
        }
      }
    }
    for (const town of towns) {
      if (
        !town.works.some(
          (w) => w.kind === "Walls" && w.end !== undefined && w.progress === 1,
        )
      )
        continue;
      const region = enclosure(
        this.world,
        this.home(town),
        closed.get(town.id)!,
      );
      this.townWalls.set(town, region);
      if (region.cells.length)
        this.regionCells.set(town, new Set(region.cells));
    }
  }
  private passable(p: Realm, at: number, sea = false) {
    if (sea) return true;
    if (cliff(this.world, at) || this.barriers.has(at)) return false;
    const owner = this.gates.get(at);
    return owner === undefined || owner === p.id;
  }
  private path(p: Realm, from: number, to: number, sea = false) {
    return route(this.world, from, to, sea, (at) => !this.passable(p, at, sea));
  }
  private occupied() {
    const occupied = new Map<number, Building | "reserved">();
    for (const at of [
      ...this.world.objectives,
      ...this.world.sites.map((site) => site.at),
    ])
      occupied.set(at, "reserved");
    for (const town of this.towns()) {
      occupied.set(this.home(town), "reserved");
      for (const crop of town.crops) occupied.set(crop.at, "reserved");
      for (const work of town.works)
        for (const at of work.cells ?? [work.at]) occupied.set(at, work.kind);
    }
    return occupied;
  }
  private place(p: Realm, kind: Building, at: number, end?: number) {
    if (!["Walls", "Watchtower", "Field depot", "Gate"].includes(kind))
      need(
        !p.works.some((w) => w.kind === kind),
        "This district is already planned.",
      );
    const from = this.home(p);
    const result = checkPlacement(
      this.world,
      from,
      kind,
      at,
      end,
      this.occupied(),
    );
    need(!result.reason, result.reason);
    const workerAt = (
      kind === "Walls" || kind === "Boatyard" ? result.cells : [at]
    ).find((v) => this.path(p, from, v));
    need(workerAt !== undefined, "Builders cannot reach this site.");
    p.works.push({
      kind,
      at,
      end,
      cells: result.cells,
      port: result.port,
      workerAt,
      progress: 0,
      stock: emptyStock(),
      hp: kind === "Walls" || kind === "Gate" ? 60 : undefined,
    });
  }
  private dispatch(p: Realm, c: Action, at: number) {
    const kind =
      c.kind === "Mobilize"
        ? "Civilians"
        : choose(c.kind, ["Army", "Convoy", "Vessel", "Civilians"] as const);
    const mobilize = c.kind === "Mobilize";
    const all = c.job === "all" || mobilize;
    const job = all ? undefined : choose(c.job, JOBS);
    const eligible = p.people.filter(
      (v) =>
        this.adult(v) &&
        this.domain(p, v.at) &&
        (all || v.job === job) &&
        ((kind !== "Army" && kind !== "Vessel") ||
          (v.trade === v.job && TROOPS.includes(v.job))),
    );
    const residents = new Set(eligible);
    const garrison = this.parties
      .filter(
        (a) =>
          a.owner === p.id &&
          this.domain(p, a.at) &&
          a.kind === "Army" &&
          !a.path.length,
      )
      .flatMap((a) =>
        a.people
          .filter((v) => this.adult(v) && (all || v.job === job))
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
        p.stock.boats >= 1 && this.built(p, "Boatyard"),
        "A completed boatyard and a boat are required.",
      );
    const start = sea ? this.port(p) : this.home(p);
    const path = this.path(p, start, at, sea);
    need(
      path && path.length,
      "Choose a reachable destination away from the town centre.",
    );
    const a: Party = {
      id: uid(),
      name: kind === "Army" ? "Company" : kind,
      kind,
      town: this.home(p),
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
        food + water + wood + stone + seeds <= this.capacity(a),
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
        if (!source.people.length) this.removeParty(source);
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
    this.parties.push(...expedition);
    this.note(
      p,
      expedition.length === 2 ? "Adults mobilized." : a.name + " dispatched.",
      start,
    );
    return expedition.map((group) => group.id);
  }
  private moveGroup(p: Realm, c: Action, at: number) {
    const ids = c.ids;
    need(
      Array.isArray(ids) && ids.length > 0 && ids.length <= 150,
      "Select between one and 150 formations.",
    );
    const armies: Party[] = [];
    const selectedCivilians = new Map<Realm, Map<number, Person[]>>();
    for (const key of new Set(ids)) {
      if (typeof key !== "string" || !key.startsWith("civil:")) {
        armies.push(this.army(p, key));
        continue;
      }
      const id = key.slice(6);
      const town = this.towns(p.id).find((t) =>
        t.people.some(
          (v) => v.id === id && this.adult(v) && !this.domain(t, v.at),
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
    const enemy = this.parties.find(
      (a) => a.id === c.enemy && a.owner !== p.id && this.canSee(p, a.at),
    );
    const enemyTown = this.towns().find(
      (t) => t.id !== p.id && this.domain(t, at),
    );
    const engageTown = Boolean(
      enemyTown && enemyTown.id !== p.id && this.canSee(p, at),
    );
    const token = uid(),
      failures: string[] = [];
    for (const army of armies) {
      const ownTown = this.towns(p.id).find(
        (t) =>
          this.domain(t, army.at) ||
          (army.kind === "Vessel" &&
            t.works.some(
              (w) =>
                w.kind === "Boatyard" && w.progress === 1 && w.port === army.at,
            )),
      );
      if (ownTown) {
        failures.push(army.name + ": use March from the town.");
        continue;
      }
      const sea = army.kind === "Vessel";
      const combat = army.kind === "Army" || sea;
      const dest =
        enemy && combat
          ? enemy.at
          : engageTown && combat
            ? this.home(enemyTown!)
            : at;
      let path = this.path(p, army.at, dest, sea);
      const wall = this.wallWorks.get(dest);
      const attack = Boolean(
        combat &&
          (enemy ||
            engageTown ||
            (wall && wall.town.id !== p.id && this.canSee(p, dest))),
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
          if (!inside(this.world, next)) continue;
          path = this.path(p, army.at, next, sea);
          if (path) break;
        }
      }
      if (!path) {
        failures.push(army.name + ": no traversable route.");
        continue;
      }
      army.path = path;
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
        const path = this.path(town, start, at);
        if (!path) {
          failures.push("Civilians: no traversable route.");
          continue;
        }
        const party: Party = {
          id: uid(),
          name: "Civilians",
          kind: "Civilians",
          owner: p.id,
          town: this.home(town),
          at: start,
          people,
          stock: emptyStock(),
          path,
          mission: "March",
          target: "",
          destination: at,
          next: 0,
          hull: 100,
          exhaustion: 0,
          embarked: false,
        };
        const sent = new Set(people);
        town.people = town.people.filter((v) => !sent.has(v));
        for (const person of people) {
          person.load = 0;
          replacements["civil:" + person.id] = party.id;
        }
        this.parties.push(party);
      }
    return { notice: failures.join(" "), replacements };
  }
  private found(p: Realm, c: Action, at: number) {
    const a = this.army(p, c.id);
    need(
      a.kind === "Civilians" &&
        a.at === at &&
        !a.path.length &&
        a.people.filter((v) => this.adult(v)).length >= FOUNDING_PEOPLE,
      "Bring at least four adults in a civilian expedition.",
    );
    need(
      this.towns().every((t) => dist(this.home(t), at) >= TOWN_SPACING) &&
        land(this.world, at) &&
        !this.occupied().has(at),
      "Choose open land away from existing towns.",
    );
    need(
      a.stock.wood >= FOUNDING_COST.wood &&
        a.stock.stone >= FOUNDING_COST.stone,
      "Carry 24 wood and 4 stone.",
    );
    const point = xy(at);
    const find = (ground: string, fallback: number) => {
      for (let d = 1; d <= 30; d++)
        for (let dz = -d; dz <= d; dz++) {
          const span = d - Math.abs(dz);
          for (const dx of span ? [-span, span] : [0]) {
            if (
              point.x + dx < 0 ||
              point.x + dx >= this.world.size ||
              point.z + dz < 0 ||
              point.z + dz >= this.world.size
            )
              continue;
            const v = cell(point.x + dx, point.z + dz);
            if (this.world.tiles[v].ground === ground && !cliff(this.world, v))
              return v;
          }
        }
      return fallback;
    };
    const name =
      String(c.name ?? "")
        .trim()
        .slice(0, 30) || "Village " + (this.towns(p.id).length + 1);
    const water = find("river", at),
      wood = find("forest", at),
      stone = find("rock", at);
    const resources = {
      at,
      name,
      river: water !== at,
      road: false,
      water,
      wood,
      stone,
      forage: find("field", at),
    };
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
    town.stock.wood -= FOUNDING_COST.wood;
    town.stock.stone -= FOUNDING_COST.stone;
    for (const v of town.people) {
      v.at = at;
      v.load = 0;
    }
    this.villages.set(at, town);
    this.owners.set(at, p.id);
    this.removeParty(a);
    this.note(p, name + " founded.", at);
    return { town: at };
  }
  note(p: Realm, text: string, at?: number) {
    const reports = (this.players.get(p.id) ?? p).reports;
    reports.unshift({ time: this.time, text, at });
    reports.length = Math.min(reports.length, 32);
  }
  built(p: Realm, k: Building) {
    return p.works.some((w) => w.kind === k && w.progress >= 1);
  }
  army(p: Realm, id: unknown) {
    const a = this.parties.find((u) => u.id === id && u.owner === p.id);
    need(a, "Select your own formation.");
    return a;
  }
  private sight(p: Realm): [number, number][] {
    const sources: [number, number][] = [];
    for (const town of this.towns(p.id)) {
      sources.push([
        this.home(town),
        this.regionCells.has(town) || this.built(town, "Walls")
          ? 19
          : this.built(town, "Housing")
            ? 13
            : 9,
      ]);
      for (const work of town.works)
        if (work.kind === "Watchtower" && work.progress === 1)
          sources.push([work.at, 6]);
    }
    for (const party of this.parties)
      if (party.owner === p.id)
        sources.push([
          party.at,
          Math.min(14, Math.round((6 * this.world.size) / MAP_SIZES[0])),
        ]);
    return sources;
  }
  canSee(p: Realm, at: number) {
    return this.sight(p).some(([origin, radius]) => dist(origin, at) <= radius);
  }
  getRealm(id: string) {
    const p = this.players.get(id);
    need(p, "Unknown realm.");
    return p;
  }
  adult(person: Person) {
    return this.year - person.cohort.born >= ADULT_AGE;
  }
  start() {
    need(
      !this.active &&
        this.players.size >= (this.opts.solo ? 1 : 2) &&
        [...this.players.values()].every((p) => p.site >= 0 && p.connected),
      this.opts.solo
        ? "Claim a founding site first."
        : "At least two connected lords must claim distinct lands.",
    );
    this.active = true;
    for (const p of this.players.values()) {
      const at = this.home(p);
      p.people = Array.from({ length: this.opts.population }, (_, i) => {
        const founder = this.person(at);
        // Stagger established households across the first twenty-year cycle.
        founder.homeTime = Math.floor((i * GENERATION) / this.opts.population);
        return founder;
      });
      p.stock.seeds = this.opts.population;
      this.owners.set(at, p.id);
      this.villages.set(at, p);
      this.note(
        p,
        "Your people have arrived. Assign water carriers and foragers, then sow a field.",
      );
    }
  }
  action(id: string, c: Action) {
    const realm = this.getRealm(id);
    const p =
      this.active && typeof c.town === "number"
        ? this.villages.get(c.town)
        : realm;
    need(p && p.id === id, "Select your own town.");
    if (c.op === "claim") {
      need(!this.active, "Match already started.");
      const s = range(c.site, 0, 7);
      need(
        ![...this.players.values()].some((q) => q !== p && q.site === s),
        "Land already claimed.",
      );
      p.site = s;
      return;
    }
    if (c.op === "start") {
      need(id === this.host, "Only the host can begin.");
      this.start();
      return;
    }
    need(
      this.active && !this.ended && !realm.out,
      "Your realm cannot issue orders.",
    );
    const at = () => {
      const position = range(c.at, 0, this.world.tiles.length - 1);
      need(position % SIZE < this.world.size, "Choose a location on the map.");
      return position;
    };
    switch (c.op) {
      case "dispatch":
        return { selectMany: this.dispatch(p, c, at()) };
      case "moveGroup":
        return this.moveGroup(p, c, at());
      case "found":
        return this.found(p, c, at());
      case "place": {
        const kind = choose(c.kind, BUILDINGS);
        this.place(
          p,
          kind,
          at(),
          c.end === undefined
            ? undefined
            : range(c.end, 0, this.world.tiles.length - 1),
        );
        return { placed: true };
      }
      case "settle": {
        const army = this.army(p, c.id);
        need(
          this.domain(p, army.at) ||
            (army.kind === "Vessel" &&
              this.built(p, "Boatyard") &&
              army.at === this.port(p)),
          "Bring the expedition to the settlement.",
        );
        for (const person of army.people) {
          person.at = this.home(p);
          p.people.push(person);
        }
        for (const good of GOODS) p.stock[good] += army.stock[good];
        if (army.kind === "Vessel") p.stock.boats++;
        this.removeParty(army);
        return {};
      }
      case "cargo": {
        const army = this.army(p, c.id);
        need(
          this.domain(p, army.at) ||
            (army.kind === "Vessel" &&
              this.built(p, "Boatyard") &&
              army.at === this.port(p)),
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
            this.capacity(army) >=
              GOODS.reduce((sum, key) => sum + army.stock[key], amount),
          "Insufficient carrying space.",
        );
        p.stock[good] -= amount;
        army.stock[good] += amount;
        return {};
      }
      case "advance": {
        need(
          this.opts.solo && id === this.host,
          "Advance time is only available in solo dev mode.",
        );
        const years = range(c.years, 1, 5);
        for (let i = 0; i < years * YEAR && !this.ended; i++) this.tick();
        break;
      }
      case "assign": {
        const from = choose(c.from, JOBS),
          to = choose(c.to, JOBS),
          n = range(c.n, 1, Math.max(120, p.people.length));
        need(from !== to, "Choose a different occupation.");
        const selected = proportional(
          p.people.filter((v) => v.job === from && this.adult(v)),
          n,
        );
        need(selected.length === n, "Too few available adults.");
        if (TROOPS.includes(to))
          need(this.built(p, "Barracks"), "Build barracks first.");
        for (const v of selected) {
          v.startingSkill[to] ??=
            v.trade === to ? 10 : v.trade === "Idle" ? 8 : 5;
          v.job = to;
          v.load = 0;
        }
        break;
      }
      case "build": {
        const kind = choose(c.kind, BUILDINGS),
          base = this.home(p);
        const remote = kind === "Watchtower" || kind === "Field depot";
        if (kind === "Walls")
          need(
            this.built(p, "Housing") && this.built(p, "Gate"),
            "Build housing and a gate before surrounding the town with walls.",
          );
        let pos = remote ? at() : base;
        const occupied = this.occupied();
        const free = (v: number) =>
          inside(this.world, v) && land(this.world, v) && !occupied.has(v);
        if (!remote) {
          const center = xy(base);
          if (kind === "Housing") pos = base - 4;
          if (
            ["Smithy", "Workshop", "Stable", "Barracks", "Granary"].includes(
              kind,
            )
          )
            pos = (center.z + 2) * SIZE + center.x + 4;
          if (kind === "Gate" || kind === "Walls")
            pos = (center.z + 7) * SIZE + center.x;
          if (kind === "Boatyard") pos = this.port(p);
          need(
            !p.works.some((w) => w.kind === kind),
            "This district is already planned.",
          );
          const options = this.world.tiles
            .map((_, i) => i)
            .filter(
              (i) =>
                dist(kind === "Boatyard" ? pos : base, i) <=
                  (kind === "Boatyard" ? 1 : 10) && free(i),
            )
            .sort((a, b) => dist(pos, a) - dist(pos, b));
          const selected = options.find(
            (v) => kind !== "Boatyard" || neighbors(v).includes(this.port(p)),
          );
          need(selected !== undefined, "No suitable building site.");
          pos = selected;
        }
        need(
          free(pos) &&
            (kind === "Boatyard" || dist(base, pos) <= 12) &&
            route(this.world, base, pos),
          "Choose reachable free land within nine tiles.",
        );
        p.works.push({ kind, at: pos, progress: 0, stock: emptyStock() });
        break;
      }
      case "sow": {
        const pos = at(),
          kind = choose(c.kind, ["seeds", "rye"] as const),
          n = range(c.n, 1, 120);
        need(
          ["meadow", "field"].includes(this.world.tiles[pos].ground) &&
            dist(this.home(p), pos) <= 5 &&
            !p.crops.some((f) => f.at === pos) &&
            !this.occupied().has(pos) &&
            !this.world.sites.some((s) => s.at === pos),
          "Select open farmland near your settlement.",
        );
        need(p.stock[kind] >= n, "Insufficient seed.");
        p.stock[kind] -= n;
        p.crops.push({ at: pos, kind, quantity: n, growth: 0 });
        break;
      }
      case "gatePolicy":
        need(this.built(p, "Gate"), "Build a gate first.");
        need(typeof c.open === "boolean", "Choose an open or closed gate.");
        p.gateOpen = c.open;
        break;
      case "workshop":
        p.workshop = choose(c.product, ["guns", "carts"] as const);
        break;
      case "harvest":
        p.harvest = range(c.percent, 0, 100);
        break;
      case "guest":
        this.handleGuest(p, c);
        break;
      case "send": {
        need(this.built(p, "Gate"), "Build a gate first.");
        const q = this.getRealm(String(c.target)),
          n = range(c.n, 2, 24);
        need(
          q !== p && !q.out && this.built(q, "Gate"),
          "Choose another active settlement with a gate.",
        );
        const people = proportional(
          p.people.filter((v) => this.adult(v) && v.job === "Idle"),
          n,
        );
        need(people.length === n, "Assign enough adults to Idle.");
        const sent = new Set(people);
        p.people = p.people.filter((v) => !sent.has(v));
        const travel = Math.ceil(dist(this.home(p), this.home(q)) / 3);
        q.guests.push({
          id: uid(),
          count: n,
          origin: id,
          people,
          special: "",
          phase: "approach",
          due: Math.ceil((this.time + travel) / 60) * 60,
          inspected: false,
          report: "",
          year: p.year,
        });
        this.note(p, "The group has departed your command.");
        break;
      }
      case "form":
        this.form(p, c);
        break;
      case "order": {
        const a = this.army(p, c.id),
          mission = choose(c.mission, [
            "March",
            "Hold",
            "Return",
            "Escort",
            "Engage",
          ] as const);
        let dest =
          mission === "Return"
            ? this.home(p)
            : mission === "Hold" || mission === "Escort"
              ? a.at
              : at();
        if (mission === "Return" && a.kind === "Vessel") dest = this.port(p);
        let escort = "";
        if (mission === "Escort") {
          const subject = this.army(p, c.target);
          need(subject !== a, "Choose another formation.");
          escort = subject.id;
          dest = subject.at;
        }
        const path = this.path(p, a.at, dest, a.kind === "Vessel");
        a.marchGroup = undefined;
        a.enemy = undefined;
        a.destination = dest;
        need(path, "No traversable route.");
        a.target = escort;
        a.path = path;
        a.travelCredit = 0;
        a.escortDestination = escort ? dest : undefined;
        a.mission = mission;
        break;
      }
      case "land": {
        const a = this.army(p, c.id),
          n = range(c.n, 1, a.people.length - 1),
          to = at();
        need(
          a.kind === "Vessel" &&
            dist(to, a.at) === 1 &&
            this.world.tiles[to].ground !== "river",
          "Choose a neighbouring shore and leave one crew member aboard.",
        );
        const people = proportional(a.people, n);
        const landing: Party = {
          ...a,
          id: uid(),
          kind: "Army",
          name: "Landing party",
          at: to,
          mission: "Hold",
          target: "",
          people,
          attack: undefined,
          stock: emptyStock(),
          path: [],
          embarked: false,
        };
        const leaving = new Set(people);
        a.people = a.people.filter((person) => !leaving.has(person));
        for (const k of ["food", "water"] as const) {
          const amount = (a.stock[k] * n) / (n + a.people.length);
          landing.stock[k] = amount;
          a.stock[k] -= amount;
        }
        this.parties.push(landing);
        break;
      }
      case "board": {
        const a = this.army(p, c.id),
          ship = this.army(p, c.target);
        need(
          a.kind === "Army" &&
            ship.kind === "Vessel" &&
            dist(a.at, ship.at) <= 1,
          "Bring the company alongside a friendly vessel.",
        );
        ship.people.push(...a.people);
        for (const k of GOODS) ship.stock[k] += a.stock[k];
        this.removeParty(a);
        break;
      }
      case "load": {
        const a = this.army(p, c.id),
          food = range(c.food, 0, 999),
          water = range(c.water, 0, 999);
        const store = this.storeAt(p, a.at);
        need(store, "Move next to your settlement or depot first.");
        need(
          store.food >= food &&
            store.water >= water &&
            a.stock.food + a.stock.water + food + water <= this.capacity(a),
          "Insufficient stock or carrying space.",
        );
        store.food -= food;
        store.water -= water;
        a.stock.food += food;
        a.stock.water += water;
        break;
      }
      case "deliver": {
        const a = this.army(p, c.id);
        const dest =
          c.target === "depot"
            ? p.works.find(
                (w) =>
                  w.kind === "Field depot" &&
                  w.progress >= 1 &&
                  dist(w.at, a.at) <= 1,
              )
            : this.army(p, c.target);
        need(
          dest && dest !== a && dist(dest.at, a.at) <= 1,
          "Move beside the recipient first.",
        );
        let space =
          "kind" in dest && "people" in dest
            ? this.capacity(dest) - dest.stock.food - dest.stock.water
            : Infinity;
        for (const k of ["water", "food"] as const) {
          const n = Math.min(a.stock[k], Math.max(0, space));
          a.stock[k] -= n;
          dest.stock[k] += n;
          space -= n;
        }
        break;
      }
      case "split": {
        const a = this.army(p, c.id),
          n = range(c.n, 1, a.people.length - 1);
        need(a.kind === "Army", "Select a land army.");
        const people = proportional(a.people, n);
        const b: Party = {
          ...a,
          id: uid(),
          name: "Detached wing",
          marchGroup: undefined,
          destination: undefined,
          enemy: undefined,
          dive: undefined,
          travelCredit: 0,
          people,
          attack: undefined,
          stock: emptyStock(),
          path: [],
          target: "",
          mission: "Hold",
        };
        const leaving = new Set(people);
        a.people = a.people.filter((person) => !leaving.has(person));
        for (const k of GOODS) {
          const q = (a.stock[k] * n) / (n + a.people.length);
          b.stock[k] = q;
          a.stock[k] -= q;
        }
        this.parties.push(b);
        return { select: b.id };
      }
      case "merge": {
        const a = this.army(p, c.id),
          b = this.army(p, c.target);
        need(
          a !== b &&
            a.kind === "Army" &&
            b.kind === "Army" &&
            dist(a.at, b.at) <= 1,
          "Bring two land armies together.",
        );
        a.people.push(...b.people);
        for (const k of GOODS) a.stock[k] += b.stock[k];
        this.parties = this.parties.filter((v) => v !== b);
        if (p.command === b.id) p.command = a.id;
        break;
      }
      case "scout": {
        const a = this.army(p, c.id);
        need(
          a.people.some((v) => v.job === "Scout"),
          "A trained scout is required.",
        );
        const contacts = this.parties.filter(
          (v) => v.owner !== id && dist(a.at, v.at) <= 5,
        );
        need(contacts.length, "No formation within scouting range.");
        need((a.scoutReady ?? 0) <= this.time, "Scouts are still returning.");
        a.scoutReady = this.time + 20;
        for (const b of contacts) {
          const estimate = b.people.length * (0.7 + this.rng() * 0.65);
          const width = estimate < 20 ? 5 : 10,
            low = Math.max(1, Math.floor(estimate / width) * width),
            high = low + width;
          this.note(
            p,
            `Scouts estimate ${low}–${high} people. ${this.types(b).join(", ")}.`,
            b.at,
          );
        }
        break;
      }
      case "dive": {
        const a = this.army(p, c.id);
        need(
          a.people.some((v) => v.job === "Diver"),
          "A trained diver is required.",
        );
        const b = this.parties.find(
          (v) => v.owner !== id && v.kind === "Vessel" && dist(a.at, v.at) <= 1,
        );
        need(b, "Move alongside an enemy vessel.");
        need(this.time >= a.next, "Formation is recovering.");
        a.next = this.time + 12;
        a.dive = { target: b.id, due: this.time + 6 };
        this.note(p, "Divers are approaching the hull.", b.at);
        break;
      }
      case "command": {
        if (c.id === "") {
          realm.command = "";
          break;
        }
        const a = this.army(p, c.id);
        need(
          this.inBattle(a),
          "Take command during a major engagement or siege.",
        );
        realm.command = a.id;
        break;
      }
      case "disband": {
        const a = this.army(p, c.id);
        need(
          dist(a.at, this.home(p)) <= 2 ||
            (a.kind === "Vessel" && a.at === this.port(p)),
          "Return home before standing down.",
        );
        for (const v of a.people) {
          v.at = this.home(p);
          p.people.push(v);
        }
        for (const k of GOODS) p.stock[k] += a.stock[k];
        if (a.kind === "Vessel") p.stock.boats++;
        this.removeParty(a);
        break;
      }
      case "surrender":
        this.eliminate(realm);
        this.victory();
        break;
      default:
        throw Error("Unknown order.");
    }
  }
  private ports = new Map<number, number>();
  port(p: Realm) {
    const placed = p.works.find(
      (w) => w.kind === "Boatyard" && w.progress === 1 && w.port !== undefined,
    );
    if (placed?.port !== undefined) return placed.port;
    const key = this.home(p);
    const cached = this.ports.get(key);
    if (cached !== undefined) return cached;
    const base = this.home(p);
    let closest = -1,
      distance = Infinity;
    for (let at = 0; at < this.world.tiles.length; at++) {
      const x = at % SIZE;
      if (x >= this.world.size || this.world.tiles[at].ground !== "river")
        continue;
      const next = dist(at, base);
      if (
        next < distance &&
        neighbors(at).some(
          (n) =>
            n < this.world.tiles.length &&
            n % SIZE < this.world.size &&
            this.world.tiles[n].ground === "river",
        )
      ) {
        closest = at;
        distance = next;
      }
    }
    need(closest >= 0, "No navigable port on this map.");
    this.ports.set(key, closest);
    return closest;
  }
  capacity(a: Party) {
    return a.people.length * (a.kind === "Army" ? 6 : 24) + a.stock.carts * 48;
  }
  storeAt(p: Realm, at: number) {
    if (
      dist(this.home(p), at) <= 2 ||
      (this.built(p, "Boatyard") && at === this.port(p))
    )
      return p.stock;
    return p.works.find(
      (w) => w.kind === "Field depot" && w.progress >= 1 && dist(at, w.at) <= 1,
    )?.stock;
  }
  form(p: Realm, c: Action) {
    const kind = choose(c.kind, ["Army", "Convoy", "Vessel"] as const),
      n = range(c.n, 1, Math.max(120, p.people.length));
    const job = choose(c.job ?? "Idle", JOBS);
    const people = proportional(
      p.people.filter(
        (v) =>
          this.adult(v) &&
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
      town: this.home(p),
      name: kind === "Army" ? job + " company" : kind,
      kind,
      at: kind === "Vessel" ? this.port(p) : this.home(p),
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
    this.parties.push(a);
    const sent = new Set(people);
    p.people = p.people.filter((v) => !sent.has(v));
    this.note(
      p,
      `${a.name} formed. Load food and water before departure.`,
      a.at,
    );
  }
  types(a: Party) {
    return [...new Set(a.people.map((v) => v.job))];
  }
  inBattle(a: Party) {
    return (
      this.parties.some(
        (b) =>
          b.owner !== a.owner &&
          dist(a.at, b.at) <= 3 &&
          a.people.length + b.people.length >= 4,
      ) ||
      this.towns().some(
        (q) =>
          q.id !== a.owner &&
          dist(this.home(q), a.at) <= 1 &&
          a.mission === "Engage",
      )
    );
  }
  removeParty(a: Party) {
    this.parties = this.parties.filter((v) => v !== a);
    const p = this.getRealm(a.owner);
    if (p.command === a.id) p.command = "";
  }

  handleGuest(p: Realm, c: Action) {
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
      if ((g.origin || g.special === "Informant") && this.rng() < 0.65) {
        this.expose(p, g);
        return;
      }
      this.note(p, "Inspection finished. No conclusive evidence.");
      return;
    }
    need(g.phase === "gate", "This group has already entered.");
    if (op === "Decline") {
      p.guests = p.guests.filter((v) => v !== g);
      this.note(p, "The travellers left the gate.");
      return;
    }
    if (op === "Trade") {
      need(p.stock.food >= 2, "Trade requires two food.");
      p.stock.food -= 2;
      if (["Rye seed", "Breeding ewes", "Workshop design"].includes(g.special))
        this.reward(p, g.special);
      else {
        p.stock.wood += 2;
        this.note(p, "Exchanged food for timber.");
      }
      p.guests = p.guests.filter((v) => v !== g);
      return;
    }
    g.phase = "admitted";
    g.due = this.time + 18;
    this.note(p, "The travellers have entered the settlement.");
  }
  expose(p: Realm, g: Guest) {
    this.note(
      p,
      g.origin
        ? "Infiltration detected. The sending realm was " +
            this.getRealm(g.origin).name +
            "."
        : "A foreign informant was discovered.",
    );
    p.guests = p.guests.filter((v) => v !== g);
  }
  reward(p: Realm, s: string) {
    if (s === "Rye seed") p.stock.rye += 4;
    if (s === "Breeding ewes") p.stock.sheep += 2;
    if (s === "Workshop design") p.tech = true;
    if (s === "Fever") p.sick = this.time + SEASON;
    if (s === "Informant") {
      const other = [...this.players.values()].find(
        (q) => q.id !== p.id && !q.out,
      );
      if (other)
        this.note(
          other,
          "A traveller reports " +
            p.name +
            " has " +
            p.people.length +
            " residents.",
          this.home(p),
        );
    }
    if (s) this.note(p, "Arrival event: " + s + ".");
  }
  visitors(p: Realm) {
    const account = this.getRealm(p.id);
    const rules = policy(
      p.resources ?? this.world.sites[p.site],
      this.opts.population,
    );
    const year = Math.floor((this.time - 1) / YEAR);
    if (year !== account.year) {
      account.year = year;
      account.offered = 0;
    }
    if (
      p.gateOpen &&
      this.built(p, "Gate") &&
      this.time % rules.interval === 0 &&
      this.rng() <
        rules.chance * (account.offered >= rules.annualCap ? 0.16 : 1)
    ) {
      const merchant = account.offered >= rules.annualCap || this.rng() < 0.14;
      const count = merchant
        ? 0
        : Math.min(
            account.offered + 1 < rules.annualCap && this.rng() < rules.pair
              ? 2
              : 1,
            rules.annualCap - account.offered,
          );
      const specials = Object.keys(SP);
      const special =
        this.rng() < rules.special
          ? specials[Math.floor(this.rng() * specials.length)]
          : "";
      account.offered += count;
      p.guests.push({
        id: uid(),
        count,
        special,
        merchant,
        phase: "gate",
        due: this.time + 90,
        inspected: false,
        report: "",
        year,
      });
      this.note(p, "Travellers are waiting at the gate.");
    }
    for (const g of [...p.guests]) {
      if (g.due > this.time) continue;
      if (g.phase === "approach") {
        if (!p.gateOpen) {
          p.guests = p.guests.filter((v) => v !== g);
          continue;
        }
        g.phase = "gate";
        g.due = this.time + 90;
        this.note(p, "Travellers are waiting at the gate.");
        continue;
      }
      if (g.phase === "admitted") {
        if ((g.origin || g.special === "Informant") && this.rng() < 0.12) {
          this.expose(p, g);
          continue;
        }
        if (g.origin) {
          g.phase = "return";
          g.report = `At ${this.time}s, observed ${p.people.length} residents and ${p.works.filter((w) => w.progress === 1).length} completed districts in ${p.name}.`;
          g.due =
            this.time +
            Math.ceil(
              dist(this.home(p), this.home(this.getRealm(g.origin))) / 3,
            );
          continue;
        }
        for (let n = 0; n < g.count; n++) {
          const v = this.person(this.home(p));
          if (g.special === "Gifted settler") v.trait = "Dexterous";
          p.people.push(v);
        }
        this.reward(p, g.special);
        this.note(
          p,
          g.merchant
            ? "The merchants completed their visit."
            : g.count + " settler(s) joined your realm.",
        );
      }
      if (g.phase === "return" && g.origin && g.people) {
        const sender = this.getRealm(g.origin),
          [runner, ...settlers] = g.people;
        if (this.rng() < 0.06) {
          this.expose(p, g);
          continue;
        }
        if (!sender.out) {
          runner.at = this.home(sender);
          sender.people.push(runner);
          this.note(sender, g.report, this.home(p));
        }
        for (const v of settlers) {
          v.at = this.home(p);
          p.people.push(v);
        }
      }
      p.guests = p.guests.filter((v) => v !== g);
    }
  }
  private economy(p: Realm) {
    const home = this.home(p),
      site = p.resources ?? this.world.sites[p.site],
      weather = climate(this.world, home, this.time);
    const cap = this.built(p, "Granary")
      ? Infinity
      : Math.max(12, p.people.length * 2);
    const farm = p.crops[0],
      work = p.works.find((w) => w.progress < 1);
    const gather = (v: Person, at: number, k: Good, amount: number) => {
      if (v.load > 0) {
        if (v.at !== home) {
          this.moveWorker(v, home);
          return;
        }
        stockAdd(p.stock, k, Math.min(v.load, Math.max(0, cap - p.stock[k])));
        v.load = 0;
        return;
      }
      if (v.at !== at) {
        this.moveWorker(v, at);
        return;
      }
      v.load = amount;
    };
    const moved = (v: Person, to: number) => {
      if (v.at === to) return true;
      this.moveWorker(v, to);
      return false;
    };
    const year = this.year;
    for (const v of p.people) {
      if (v.job === "Idle") continue;
      const strength = ageStrength(year - v.cohort.born);
      if (!strength) continue;
      const e =
        efficiency(v) *
        strength *
        (p.sick > this.time ? 0.65 : 1) *
        (v.trait === "Dexterous" ? 1.1 : 1);
      let working = true;
      if (
        ["Forager", "Fisher", "Water carrier", "Woodcutter", "Mason"].includes(
          v.job,
        )
      ) {
        if (v.job === "Fisher")
          gather(
            v,
            site.water,
            "food",
            3.5 * e * (weather === "Storm" ? 0.35 : 1),
          );
        if (v.job === "Forager") gather(v, site.forage, "food", 3 * e);
        if (v.job === "Water carrier")
          gather(
            v,
            site.water,
            "water",
            4 * e * (weather === "Drought" ? 0.6 : 1),
          );
        if (v.job === "Woodcutter") gather(v, site.wood, "wood", 2 * e);
        if (v.job === "Mason") gather(v, site.stone, "stone", 1.5 * e);
      } else if (v.job === "Farmer") {
        if (farm && moved(v, farm.at))
          farm.growth +=
            e *
            0.005 *
            (weather === "Snow"
              ? 0.38
              : weather === "Drought"
                ? 0.5
                : weather === "Rain"
                  ? 1.25
                  : 1);
        else working = false;
      } else if (v.job === "Builder") {
        if (work && work.progress < 1 && moved(v, work.workerAt ?? work.at)) {
          const [wood, stone] = buildingCost(work),
            step = Math.min(
              1 - work.progress,
              e / 22,
              p.stock.wood / wood,
              p.stock.stone / stone,
            );
          p.stock.wood = Math.max(0, p.stock.wood - step * wood);
          p.stock.stone = Math.max(0, p.stock.stone - step * stone);
          work.progress += step;
          if (work.progress >= 0.999999) {
            work.progress = 1;
            if (work.kind === "Walls" || work.kind === "Gate")
              this.territoryChanged();
            this.note(p, work.kind + " is ready.", work.at);
          }
          working = step > 0;
        } else working = false;
      } else {
        const facility: Partial<Record<Job, Building>> = {
          Blacksmith: "Smithy",
          Artificer: "Workshop",
          Shipwright: "Boatyard",
          Herdsman: "Stable",
        };
        const kind = facility[v.job] ?? "Barracks",
          building = p.works.find((w) => w.kind === kind && w.progress === 1);
        if (!building || !moved(v, building.at)) continue;
        if (TROOPS.includes(v.job)) {
          if (v.trade === v.job) continue;
          const previous = v.practice[v.job] ?? 0;
          if (previous === 0) {
            const cost =
              v.job === "Gunner"
                ? "guns"
                : v.job === "Cavalry"
                  ? "horses"
                  : "arms";
            if (p.stock[cost] < 1) continue;
            p.stock[cost]--;
          }
        } else if (v.job === "Herdsman") {
          if (this.time % 30 === 0 && p.stock.food >= 2) {
            p.stock.food -= 2;
            p.stock.horses++;
            if (p.stock.sheep >= 2) p.stock.sheep++;
          }
          if (p.stock.sheep >= 2 && this.time % 15 === 0) p.stock.food += 2;
        } else {
          const product =
            v.job === "Blacksmith"
              ? "arms"
              : v.job === "Artificer"
                ? p.workshop
                : "boats";
          const step =
            (e * (p.tech ? 1.25 : 1)) / (product === "arms" ? 8 : 18);
          if (p.stock.wood < step * 2 || p.stock.stone < step) continue;
          p.stock.wood -= step * 2;
          p.stock.stone -= step;
          p.stock[product] += step;
        }
      }
      if (working && v.job !== v.trade) {
        v.startingSkill[v.job] ??= v.trade === "Idle" ? 8 : 5;
        v.practice[v.job] = (v.practice[v.job] ?? 0) + 1;
        if (efficiency(v) === 1) {
          v.trade = v.job;
          this.note(p, "Training completed: " + v.job + ".");
        }
      }
    }
    if (farm && farm.growth >= 1) {
      const yieldCount = Math.floor(
        farm.quantity *
          4 *
          this.world.tiles[farm.at].fertility *
          (farm.kind === "rye" ? 1.2 : 1),
      );
      const food = Math.floor((yieldCount * p.harvest) / 100);
      p.stock.food += food;
      p.stock[farm.kind] += yieldCount - food;
      p.crops.shift();
      this.note(
        p,
        `Harvest: ${food} food, ${yieldCount - food} seed retained.`,
        farm.at,
      );
    }
    if (this.time % 10 === 0) {
      const ration = this.rationUnits(p.people) * 0.105,
        short = p.stock.food < ration || p.stock.water < ration * 1.3;
      p.stock.food = Math.max(0, p.stock.food - ration);
      p.stock.water = Math.max(0, p.stock.water - ration * 1.3);
      p.strain = short ? p.strain + 10 : Math.max(0, p.strain - 10);
      if (p.strain >= 150 && p.people.length) {
        p.people.pop();
        p.strain = 105;
        this.note(p, "Prolonged shortages cost one resident.");
      }
    }
  }
  /** Accrue residence at the actual tile after movement. An assembled garrison
   * still lives at home; its members' old civilian coordinates are stale. */
  private townRadius(p: Realm) {
    return p.works.some(
      (w) => w.kind === "Walls" && w.progress === 1 && w.end === undefined,
    )
      ? 15
      : this.built(p, "Housing")
        ? 11
        : TOWN_RADIUS;
  }
  private demography(p: Realm) {
    const home = this.home(p);
    const census = this.time % YEAR === 0;
    const adults: Person[] = [];
    const due: Person[] = [];
    const record = (person: Person, inTown: boolean) => {
      if (inTown && person.homeTime < GENERATION) person.homeTime++;
      if (!census) return;
      if (inTown && this.adult(person)) {
        adults.push(person);
        if (person.homeTime >= GENERATION) due.push(person);
      }
    };
    for (const person of p.people) record(person, this.domain(p, person.at));
    for (const group of this.parties) {
      if (group.owner !== p.id) continue;
      const inTown =
        this.towns(p.id).find((t) => this.domain(t, group.at)) === p;
      for (const person of group.people) record(person, inTown);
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
      const i = Math.floor(this.rng() * (adults.length - 1));
      const partner = adults[i >= positions.get(parent)! ? i + 1 : i];
      const child = this.person(home, 0);
      child.parents = [parent.id, partner.id];
      child.trait = this.rng() < 0.5 ? parent.trait : partner.trait;
      parent.homeTime -= GENERATION;
      p.people.push(child);
    }
    p.births += due.length;
    this.note(p, `Annual census: ${due.length} births.`);
  }
  private rationUnits(people: readonly Person[]) {
    const year = this.year;
    return people.reduce(
      (sum, person) => sum + rationFactor(year - person.cohort.born),
      0,
    );
  }
  private ageCensus() {
    const year = this.year;
    const alive = (person: Person) => year - person.cohort.born < DEATH_AGE;
    const warned = (people: readonly Person[]) =>
      people.filter((person) => year - person.cohort.born === WARNING_AGE)
        .length;
    for (const realm of this.towns()) {
      const previous = realm.people.length;
      realm.people = realm.people.filter(alive);
      const deaths = previous - realm.people.length;
      realm.ageDeaths += deaths;
      if (deaths) this.note(realm, `Old age: ${deaths} residents died.`);
      const warning = warned(realm.people);
      if (warning)
        this.note(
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
    for (const group of [...this.parties]) {
      const realm = this.getRealm(group.owner);
      const previous = group.people.length;
      group.people = group.people.filter(alive);
      const deaths = previous - group.people.length;
      realm.ageDeaths += deaths;
      if (deaths)
        this.note(realm, `${group.name}: ${deaths} died of old age.`, group.at);
      if (!group.people.length) {
        this.removeParty(group);
        continue;
      }
      const warning = warned(group.people);
      if (warning)
        this.note(
          realm,
          `${group.name}: ${warning} reached 80. Replace them within five years.`,
          group.at,
        );
    }
  }
  private combatPower(people: readonly Person[]) {
    const year = this.year;
    return people.reduce(
      (power, person) =>
        power +
        ageStrength(year - person.cohort.born) *
          (person.job === "Gunner" ? 1.8 : person.job === "Cavalry" ? 1.4 : 1) *
          (person.trait === "Dexterous" ? 1.15 : 1),
      0,
    );
  }
  private pathsToWork = new Map<number, Map<number, number>>();
  moveWorker(v: Person, to: number) {
    if (
      dist(v.at, to) === 1 &&
      !this.barriers.has(to) &&
      !cliff(this.world, to)
    ) {
      v.at = to;
      return;
    }
    const target =
      this.world.tiles[to].ground === "river"
        ? neighbors(to)
            .filter((n) => this.world.tiles[n].ground !== "river")
            .sort((a, b) => dist(v.at, a) - dist(v.at, b))[0]
        : to;
    if (target !== undefined) {
      let directions = this.pathsToWork.get(target);
      if (!directions) {
        directions = new Map();
        this.pathsToWork.set(target, directions);
      }
      if (!directions.has(v.at)) {
        let from = v.at;
        for (const step of route(
          this.world,
          from,
          target,
          false,
          (at) => this.barriers.has(at) || cliff(this.world, at),
        ) ?? []) {
          directions.set(from, step);
          from = step;
        }
      }
      const next = directions.get(v.at);
      if (next !== undefined) v.at = next;
    }
  }
  private march() {
    const traces = new Map<Party, number[]>();
    for (const a of [...this.parties]) {
      const p = this.getRealm(a.owner);
      const visited = [a.at];
      if (a.marchGroup) traces.set(a, visited);
      if (p.out || !this.parties.includes(a)) continue;
      if (a.dive && this.time >= a.dive.due) {
        const target = this.parties.find((v) => v.id === a.dive!.target);
        delete a.dive;
        if (target && dist(a.at, target.at) <= 1) {
          if (this.rng() < 0.65) {
            target.hull -= 50;
            this.note(p, "Divers damaged an enemy hull.", target.at);
            if (target.hull <= 0) this.removeParty(target);
          } else
            this.note(
              this.getRealm(target.owner),
              "Divers sighted beside the vessel.",
              target.at,
            );
        } else this.note(p, "The vessel moved out of reach.");
      }
      const sea = a.kind === "Vessel";
      const enemy = this.parties.find(
        (b) => b.id === a.enemy && this.canSee(p, b.at),
      );
      if (enemy && enemy.at !== a.destination) {
        const path = this.path(p, a.at, enemy.at, sea);
        if (path) {
          a.path = path;
          a.destination = enemy.at;
        }
      }
      if (a.mission === "Escort") {
        const target = this.parties.find((b) => b.id === a.target);
        if (
          target &&
          dist(a.at, target.at) > 1 &&
          target.at !== a.escortDestination
        ) {
          a.path = this.path(p, a.at, target.at, sea) ?? [];
          a.escortDestination = target.at;
        }
      }
      if (a.path.length && this.time >= a.next) {
        let credit = (a.travelCredit ?? 0) + 1;
        let traveled = false;
        // Close to enemy formations, keep movement granular for sighting and combat.
        const nearby = this.parties.some(
          (other) => other.owner !== a.owner && dist(a.at, other.at) <= 24,
        );
        while (a.path.length) {
          const next = a.path[0],
            weather = climate(this.world, a.at, this.time);
          const cost = stepSeconds(
            this.world,
            a.at,
            next,
            sea,
            weather,
            a.exhaustion > 30,
          );
          if (credit + 1e-9 < cost) break;
          if (!this.passable(p, next, sea)) {
            a.path =
              a.destination === undefined
                ? []
                : (this.path(p, a.at, a.destination, sea) ?? []);
            break;
          }
          credit -= cost;
          a.at = next;
          visited.push(next);
          a.path.shift();
          traveled = true;
          if (nearby) {
            credit = 0;
            break;
          }
        }
        a.travelCredit = a.path.length ? credit : 0;
        if (traveled && !a.path.length && a.mission !== "Escort")
          this.note(p, `${a.name} arrived.`, a.at);
      }
      if (this.time % 10 === 0) {
        const n = this.rationUnits(a.people) * 0.12,
          short = a.stock.food < n || a.stock.water < n * 1.3;
        a.stock.food = Math.max(0, a.stock.food - n);
        a.stock.water = Math.max(0, a.stock.water - n * 1.3);
        a.exhaustion = short
          ? a.exhaustion + 10
          : Math.max(0, a.exhaustion - 10);
        if (a.exhaustion >= 100) {
          a.people.pop();
          a.exhaustion = 75;
          if (!a.people.length) {
            this.removeParty(a);
            continue;
          }
        }
      }
    }
    for (const [a, track] of traces) {
      if (!this.parties.includes(a) || !a.marchGroup) continue;
      for (const [b, other] of traces) {
        if (
          b === a ||
          b.owner !== a.owner ||
          b.marchGroup !== a.marchGroup ||
          !this.parties.includes(b)
        )
          continue;
        if (!other.some((at) => track.includes(at))) continue;
        // The leading company survives and continues along its remaining route.
        const keep = a.path.length <= b.path.length ? a : b,
          join = keep === a ? b : a;
        keep.people.push(...join.people);
        for (const k of GOODS) keep.stock[k] += join.stock[k];
        keep.exhaustion = Math.max(keep.exhaustion, join.exhaustion);
        if (this.getRealm(a.owner).command === join.id)
          this.getRealm(a.owner).command = keep.id;
        this.removeParty(join);
        this.note(this.getRealm(a.owner), "Companies joined.", keep.at);
        if (join === a) break;
      }
    }
    if (this.time % 6 !== 0) return;
    for (const army of this.parties) {
      if (army.kind !== "Army" || army.mission !== "Engage") continue;
      const town = this.villages.get(army.destination ?? -1);
      const wall = neighbors(army.at)
        .map((at) => this.wallWorks.get(at))
        .find(
          (v) =>
            v &&
            v.town.id !== army.owner &&
            (v.town === town || v.work.cells?.includes(army.destination ?? -1)),
        );
      if (!wall) continue;
      wall.work.hp = (wall.work.hp ?? 60) - this.combatPower(army.people);
      if (wall.work.hp > 0) continue;
      wall.town.works = wall.town.works.filter((w) => w !== wall.work);
      this.territoryChanged();
      army.path =
        this.path(this.getRealm(army.owner), army.at, army.destination!) ?? [];
    }
    const losses = new Map<Party, number>();
    for (const a of this.parties) {
      if (a.kind === "Convoy" || a.kind === "Civilians") continue;
      const ranged = a.people.some(
        (m) => m.job === "Archer" || m.job === "Gunner",
      );
      const b = this.parties.find(
        (v) =>
          v.owner !== a.owner &&
          (ranged || (v.kind === "Vessel") === (a.kind === "Vessel")) &&
          dist(a.at, v.at) <= (ranged ? 2 : 1),
      );
      if (b) {
        const power =
          this.combatPower(a.people) * (a.exhaustion > 30 ? 0.5 : 1);
        const strength =
          a.people.reduce(
            (sum, person) => sum + ageStrength(this.year - person.cohort.born),
            0,
          ) / a.people.length;
        const carry = a.attack?.target === b.id ? a.attack.remainder : 0;
        const damage = Math.max(strength, power / 6) + carry;
        const casualties = Math.floor(damage + 1e-9);
        a.attack = {
          target: b.id,
          remainder: Math.max(0, damage - casualties),
        };
        if (casualties) losses.set(b, (losses.get(b) ?? 0) + casualties);
      } else a.attack = undefined;
    }
    for (const [a, n] of losses) {
      const fallen = new Set(proportional(a.people, n));
      a.people = a.people.filter((person) => !fallen.has(person));
      if (!a.people.length) {
        this.note(this.getRealm(a.owner), a.name + " lost.", a.at);
        this.removeParty(a);
      }
    }
  }
  private capture() {
    const points = [
      ...this.world.objectives,
      ...this.towns().map((p) => this.home(p)),
    ];
    for (const point of points) {
      const present = this.parties.filter(
        (a) =>
          a.kind !== "Convoy" &&
          a.kind !== "Civilians" &&
          dist(a.at, point) <= 1,
      );
      const ids = [...new Set(present.map((a) => a.owner))];
      if (ids.length !== 1 || this.owners.get(point) === ids[0]) {
        this.sieges.delete(point);
        continue;
      }
      const old = this.owners.get(point),
        owner = this.getRealm(ids[0]);
      const homeland = this.villages.get(point);
      if (homeland) {
        if (!present.some((a) => a.mission === "Engage")) {
          this.sieges.delete(point);
          continue;
        }
        const defenders = this.combatPower(
          homeland.people.filter(
            (v) => TROOPS.includes(v.trade) && v.job === v.trade,
          ),
        );
        if (
          homeland.id === old &&
          defenders >=
            present.reduce((n, a) => n + this.combatPower(a.people), 0)
        ) {
          this.sieges.delete(point);
          continue;
        }
        const siege = this.sieges.get(point);
        if (siege?.owner !== owner.id) {
          this.sieges.set(point, { owner: owner.id, since: this.time });
          continue;
        }
        if (
          this.time - siege.since <
          (this.regionCells.has(homeland) ||
          homeland.works.some(
            (w) =>
              w.kind === "Walls" && w.progress === 1 && w.end === undefined,
          )
            ? 45
            : 20)
        )
          continue;
        this.sieges.delete(point);
      }
      this.owners.set(point, owner.id);
      this.note(owner, "Control established.", point);
      if (
        homeland &&
        old &&
        this.opts.mode === "Conquest" &&
        !homeland.out &&
        homeland.id !== owner.id
      ) {
        const former = this.getRealm(homeland.id);
        if (homeland === former) {
          const replacement = this.towns(former.id).find((t) => t !== homeland);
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
            this.players.set(former.id, replacement);
          } else {
            // Keep a free-standing account for the defeat screen.
            const defeated = { ...former };
            this.players.set(former.id, defeated);
            this.eliminate(defeated);
          }
        }
        homeland.townName ??= this.world.sites[homeland.site].name;
        homeland.id = owner.id;
        homeland.out = false;
        homeland.seen = owner.seen;
        homeland.reports = owner.reports;
        homeland.command = "";
        homeland.guests = [];
        this.territoryChanged();
      }
    }
    const ruler = this.owners.get(this.world.capital) ?? "";
    this.streak = ruler
      ? this.capitalOwner === ruler
        ? this.streak + 1
        : 1
      : 0;
    this.capitalOwner = ruler;
    if (ruler) this.getRealm(ruler).held++;
    if (this.time % seasonAt(this.world, this.time - 1).length === 0)
      for (const at of this.world.objectives) {
        const id = this.owners.get(at);
        if (id) this.getRealm(id).score++;
      }
  }
  eliminate(p: Realm) {
    p.out = true;
    for (const town of this.towns(p.id)) town.out = true;
    this.territoryChanged();
    p.command = "";
    this.parties = this.parties.filter((a) => a.owner !== p.id);
    for (const [at, id] of this.owners) if (id === p.id) this.owners.delete(at);
    this.note(p, "Your realm has fallen.");
  }
  victory() {
    if (this.opts.solo && this.players.get(this.host)?.out === false) return;
    const alive = [...this.players.values()].filter((p) => !p.out);
    let winners: Realm[] = [];
    if (alive.length <= 1) winners = alive;
    else if (this.opts.mode === MODES[0] && this.streak >= CAPITAL_HOLD)
      winners = [this.getRealm(this.capitalOwner)];
    else if (this.time >= this.opts.minutes * 60) {
      const score = (p: Realm) =>
        this.opts.mode === MODES[0]
          ? p.held
          : this.opts.mode === MODES[2]
            ? p.score
            : this.towns(p.id).length;
      const best = Math.max(...alive.map(score));
      winners = alive.filter((p) => score(p) === best);
    } else return;
    this.ended = true;
    this.winner = winners.length === 1 ? winners[0].name : "Draw";
  }
  tick() {
    if (!this.active || this.ended) return;
    this.time++;
    if (this.time % YEAR === 0) this.ageCensus();
    for (const p of this.towns())
      if (!p.out) {
        this.economy(p);
      }
    this.march();
    for (const realm of this.towns()) this.demography(realm);
    for (const realm of this.towns()) this.visitors(realm);
    this.capture();
    this.victory();
    for (const p of this.players.values())
      for (const a of this.parties)
        if (a.owner !== p.id && this.canSee(p, a.at)) {
          const tower = this.towns(p.id)
            .flatMap((t) => t.works)
            .some(
              (w) =>
                w.kind === "Watchtower" &&
                w.progress === 1 &&
                dist(w.at, a.at) <= 3,
            );
          p.seen.set(a.id, {
            at: a.at,
            time: this.time,
            types: tower ? this.types(a) : [],
          });
        }
  }
  view(id: string, registerPage = 0, selectedTown?: number) {
    const realm = this.getRealm(id);
    const p =
      this.towns(id).find((v) => this.home(v) === selectedTown) ?? realm;
    const members = [...this.players.values()].map((q) => ({
      id: q.id,
      name: q.name,
      site: q.site,
      out: q.out,
      connected: q.connected,
      gate: this.built(q, "Gate"),
    }));
    const base = {
      opts: this.opts,
      you: id,
      host: this.host,
      members,
      time: this.time,
      active: this.active,
      ended: this.ended,
      winner: this.winner,
    };
    if (!this.active) return { ...base, realm: null };
    const sight = this.sight(p);
    const visible = (at: number) =>
      sight.some(([origin, radius]) => dist(origin, at) <= radius);
    const contacts = [...p.seen.entries()]
      .filter(([, v]) => this.time - v.time <= SEASON * 2)
      .map(([key, v]) => ({ ...v, live: v.time === this.time, key }));
    const own = this.parties
      .filter((a) => a.owner === id)
      .map((a) => ({
        id: a.id,
        name: a.name,
        at: a.at,
        kind: a.kind,
        people: a.people.length,
        stock: a.stock,
        capacity: this.capacity(a),
        mission: a.mission,
        path: a.path.slice(0, 160),
        destination: a.destination,
        insideTown: this.towns(id)
          .filter(
            (t) =>
              this.domain(t, a.at) ||
              (a.kind === "Vessel" &&
                t.works.some(
                  (w) =>
                    w.kind === "Boatyard" &&
                    w.progress === 1 &&
                    w.port === a.at,
                )),
          )
          .map((t) => this.home(t))[0],
        leavesTown: a.path.length > 0,
        eta: Math.ceil(
          a.path.reduce(
            (state, next) => {
              state.seconds += stepSeconds(
                this.world,
                state.from,
                next,
                a.kind === "Vessel",
                climate(this.world, state.from, this.time),
                a.exhaustion > 30,
              );
              state.from = next;
              return state;
            },
            { from: a.at, seconds: 0 },
          ).seconds,
        ),
        battle: this.inBattle(a),
        types: this.types(a),
        hull: a.hull,
        rations: this.rationUnits(a.people),
        ageStrength: (100 * this.rationUnits(a.people)) / a.people.length,
        nearDeath: a.people.filter(
          (person) => this.year - person.cohort.born >= WARNING_AGE,
        ).length,
      }));
    const workforce = JOBS.map((job) => ({
      job,
      adults: 0,
      proficient: 0,
      efficiencySum: 0,
    }));
    const totals = new Map(workforce.map((row) => [row.job, row]));
    const tiles = new Map<number, number>();
    let children = 0,
      gifted = 0,
      homeAdults = 0,
      residentsAway = 0;
    const home = this.home(p);
    for (const person of p.people) {
      if (!this.adult(person)) children++;
      else {
        const row = totals.get(person.job)!;
        row.adults++;
        row.proficient += Number(person.trade === person.job);
        row.efficiencySum +=
          efficiency(person) * ageStrength(this.year - person.cohort.born);
      }
      gifted += Number(person.trait !== "Ordinary");
      if (!this.domain(p, person.at)) residentsAway++;
      else if (this.adult(person)) homeAdults++;
      tiles.set(person.at, Math.min(3, (tiles.get(person.at) ?? 0) + 1));
    }
    let deployedAway = 0;
    for (const group of this.parties)
      if (group.owner === id) {
        if (!this.domain(p, group.at)) deployedAway += group.people.length;
        else
          for (const person of group.people)
            if (this.adult(person)) homeAdults++;
      }
    const civilianCohorts = cohortCounts(p.people);
    const serviceCohorts = new Map<Cohort, { army: number; convoy: number }>();
    for (const group of this.parties)
      if (group.owner === id) {
        for (const [cohort, count] of cohortCounts(group.people)) {
          const row = serviceCohorts.get(cohort) ?? { army: 0, convoy: 0 };
          if (group.kind === "Convoy") row.convoy += count;
          else row.army += count;
          serviceCohorts.set(cohort, row);
        }
      }
    const cohorts = [
      ...new Set([...civilianCohorts.keys(), ...serviceCohorts.keys()]),
    ]
      .sort((a, b) => a.born - b.born)
      .map((cohort) => ({
        born: cohort.born,
        age: this.year - cohort.born,
        civilians:
          (civilianCohorts.get(cohort) ?? 0) +
          (serviceCohorts.get(cohort)?.convoy ?? 0),
        personnel: serviceCohorts.get(cohort)?.army ?? 0,
      }));
    const pages = Math.max(1, Math.ceil(p.people.length / REGISTER_SIZE));
    const page = Math.min(pages - 1, Math.max(0, registerPage));
    return {
      ...base,
      realm: {
        site: p.site,
        town: this.home(p),
        towns: this.towns(id).map((t) => ({
          at: this.home(t),
          name: t.townName ?? this.world.sites[t.site].name,
          population: t.people.length,
          garrison:
            t.people.filter((v) => TROOPS.includes(v.trade) && this.adult(v))
              .length +
            this.parties
              .filter(
                (a) =>
                  a.owner === id &&
                  a.kind === "Army" &&
                  this.domain(t, a.at) &&
                  !a.path.length,
              )
              .reduce((n, a) => n + a.people.length, 0),
          food: t.stock.food,
          water: t.stock.water,
          radius: this.townRadius(t),
          region: this.townWalls.get(t)?.cells ?? [],
          opening: this.townWalls.get(t)?.opening,
          fortified: this.regionCells.has(t),
          housing: t.works.find((w) => w.kind === "Housing" && w.progress === 1)
            ?.at,
          works: t.works.map(({ stock, ...w }) => w),
          crops: t.crops,
        })),
        civilians: this.towns(id).flatMap((t) =>
          t.people
            .filter((v) => this.adult(v) && !this.domain(t, v.at))
            .map((v) => ({
              id: v.id,
              at: v.at,
              job: v.job,
              town: this.home(t),
            })),
        ),
        stock: p.stock,
        population: p.people.length,
        children,
        gifted,
        homeAdults,
        deployedAway,
        residentsAway,
        workforce,
        occupiedTiles: [...tiles.entries()],
        page,
        pages,
        people: p.people
          .slice(page * REGISTER_SIZE, (page + 1) * REGISTER_SIZE)
          .map((v) => ({
            id: v.id,
            job: v.job,
            trade: v.trade,

            parents: v.parents,
            trait: v.trait,
            at: v.at,
            progress: v.practice[v.job] ?? 0,
            eff: efficiency(v),
          })),
        works: p.works,
        crops: p.crops,
        reports: realm.reports,
        parties: own,
        contacts,
        sight,
        guests: p.guests
          .filter((g) => g.phase === "gate" || g.phase === "admitted")
          .map((g) => ({ id: g.id, phase: g.phase, inspected: g.inspected })),
        harvest: p.harvest,
        command: realm.command,
        policy: policy(
          p.resources ?? this.world.sites[p.site],
          this.opts.population,
        ),
        sick: p.sick > this.time,
        strain: p.strain,
        tech: p.tech,
        births: p.births,
        ageDeaths: p.ageDeaths,
        cohorts,
        gateOpen: p.gateOpen,
        workshop: p.workshop,
        weather: climate(this.world, this.home(p), this.time),
        forecast: climate(
          this.world,
          this.home(p),
          seasonAt(this.world, this.time).next,
        ),
        score: realm.score,
        held: realm.held,
        streak: this.streak,
        control: [...this.owners.entries()].filter(
          ([at]) => this.world.objectives.includes(at) || visible(at),
        ),
        foreignTowns: this.towns()
          .filter((q) => q.id !== id && visible(this.home(q)))
          .map((q) => ({
            at: this.home(q),
            owner: q.id,
            housing: q.works.find(
              (w) => w.kind === "Housing" && w.progress === 1,
            )?.at,
            walls: q.works.some(
              (w) =>
                w.kind === "Walls" && w.progress === 1 && w.end === undefined,
            ),
          })),
        foreignWorks: this.towns()
          .filter((q) => q.id !== id)
          .flatMap((q) =>
            q.works.flatMap((w) => {
              const cells = w.cells?.filter(visible);
              if (w.kind === "Walls" && cells?.length)
                return [
                  {
                    kind: w.kind,
                    at: cells[0],
                    progress: w.progress,
                    end: undefined,
                    cells,
                  },
                ];
              return visible(w.at)
                ? [
                    {
                      kind: w.kind,
                      at: w.at,
                      progress: w.progress,
                      end: undefined,
                      cells,
                    },
                  ]
                : [];
            }),
          ),
      },
    };
  }
}
export type Snapshot = ReturnType<Game["view"]>;
