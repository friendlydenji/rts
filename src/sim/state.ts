import { Explored } from "../world/explored";
import { randomInt, randomUUID } from "node:crypto";
import { ADULT_AGE, type Cohort } from "../population";
import { type Placement } from "../settlement";
import {
  GENERATION,
  MAP_SIZES,
  MATCH_MINUTES,
  TRAINING_STEP,
  YEAR,
  dist,
  emptyStock,
  makeWorld,
  random,
  type Building,
  type Good,
  type Job,
  type Stock,
  type World,
} from "../world";
import { findMapDef, MAP_IDS, mapDef, mapModes, seatLimit, validMapSize, workshopProducts } from "../mapdefs";
import { serviceSummary } from "./service-summary";
import { port } from "./systems/territory";
import { clearBuildArea } from "./founding";
import type { ResourceKind } from "../world/resources";

export type Person = {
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
  gathering?: Gathering;
  building?: number;
  farming?: number;
  harvestLoad?: HarvestLoad;
  /** Forest cell this woodcutter works, on maps where forest wears out. */
  cut?: number;
};
export type Gathering = { /** Source picked by the game, not the player. */ auto?: boolean;
  node: string;
  load?: { kind: ResourceKind; amount: number };
  depleted?: boolean;
};
export type HarvestLoad = { kind: "seeds" | "rye"; food: number; seed: number };
export type Crop = {
  at: number;
  kind: "seeds" | "rye";
  quantity: number;
  growth: number;
  harvestedFood?: number;
  harvestedSeed?: number;
};
export type Works = Placement & {
  stock: Stock;
  port?: number;
  workerAt?: number;
};
export type Mission = "Hold" | "March" | "Engage" | "Escort" | "Return";
export type FormationOrder = { shape: "line" | "arc" | "column"; width: number; yaw: number };
export type Party = {
  formation?: FormationOrder;
  gathering?: Gathering;
  building?: number;
  farming?: number;
  harvestLoad?: HarvestLoad;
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
  rev?: number;
  stock: Stock;
  path: number[];
  pathSurvey?: number;
  mission: Mission;
  target: string;
  exhaustion: number;
  next: number;
  travelCredit?: number;
  escortDestination?: number;
  hull: number;
  scoutReady?: number;
  /** Guerrilla march: the party hides when its cover allows and creeps while it does. */
  guerrilla?: boolean;
  /** Time until which an attack keeps the party in plain sight. */
  exposedUntil?: number;
  dive?: { target: string; due: number };
  embarked: boolean;
  attack?: { target: string; remainder: number };
};
export type Guest = {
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
export type Report = { time: number; text: string; at?: number };
export type Realm = {
  id: string;
  name: string;
  site: number;
  anchor?: number;
  campPlaced?: boolean;
  campPath?: number[];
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
  known: Explored;
  sightKeys: Set<string>;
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
  fieldStart?: boolean;
};
export type Action = { op: string; [key: string]: unknown };
export class RuleError extends Error {}
export const uid = () => randomUUID();
export const range = (v: unknown, min: number, max: number) => {
  if (typeof v !== "number" || !Number.isSafeInteger(v) || v < min || v > max)
    throw new RuleError("Value outside permitted range.");
  return v;
};
export const choose = <T extends string>(
  v: unknown,
  values: readonly T[],
): T => {
  const value = values.find((option) => option === v);
  if (value === undefined) throw new RuleError("Invalid selection.");
  return value;
};
export function need(ok: unknown, message: string): asserts ok {
  if (!ok) throw new RuleError(message);
}
export const SP = {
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
export function stockAdd(s: Stock, k: Good, n: number) {
  s[k] = Math.max(0, s[k] + n);
}

export function roomOptions(o: Partial<Options>): Options {
  const mapId = o.template ?? MAP_IDS[0];
  const def = typeof mapId === "string" ? findMapDef(mapId) : undefined;
  need(def, "Invalid selection.");
  const authored = def.kind === "recipe";
  if (authored)
    need(Number.isInteger(def.seats) && def.seats >= 1 && def.seats <= 8 &&
      def.seats <= def.recipe.sites.length, "Invalid map seat count.");
  const modes = mapModes(def);
  const opts = {
    mode: choose(o.mode ?? modes[0], modes),
    template: def.id,
    population: range(o.population ?? 24, 8, 120),
    minutes: o.minutes ?? 80,
    solo: o.solo === true,
    ...(o.fieldStart === true && { fieldStart: true }),
    mapSize: o.mapSize ?? (authored ? def.size.width : MAP_SIZES[0]),
    seed: range(o.seed ?? randomInt(1000000), 0, 2147483647),
  };
  need(
    MATCH_MINUTES.some((n) => n === opts.minutes),
    "Invalid campaign time limit.",
  );
  need(validMapSize(opts.template, opts.mapSize), "Invalid map size.");
  return opts;
}
export class GameState {
  world: World;
  opts: Options;
  time = 0;
  active = false;
  ended = false;
  winner = "";
  host = "";
  players = new Map<string, Realm>();
  parties: Party[] = [];
  villages = new Map<number, Realm>();
  townWalls = new Map<Realm, { cells: number[]; opening?: number }>();
  regionCells = new Map<Realm, Set<number>>();
  gates = new Map<number, string>();
  barriers = new Map<number, Realm>();
  wallWorks = new Map<number, { town: Realm; work: Works }>();
  /** Forest left in each cell this room has touched. Absent means untouched, 1. Terrain itself never changes. */
  forest = new Map<number, number>();
  /** Bumped whenever the overlay changes, so a view can tell. */
  forestVersion = 0;
  /** Woodcutters per forest cell this second, and each town's nearest trees. */
  cutting = new Map<number, number>();
  groves = new Map<string, { time: number; cells: number[] }>();
  owners = new Map<number, string>();
  capitalOwner = "";
  streak = 0;
  sieges = new Map<number, { owner: string; since: number }>();
  rng: () => number;
  cohorts = new Map<number, Cohort>();
  get year() {
    return Math.floor(this.time / YEAR);
  }
  readonly fingerprint: string;
  hasSeat(id: string) {
    return this.players.has(id);
  }
  setConnected(id: string, connected: boolean) {
    const player = this.players.get(id);
    if (player) player.connected = connected;
  }
  leave(id: string) {
    this.setConnected(id, false);
    if (this.active) return;
    this.players.delete(id);
    if (this.host === id) this.host = this.players.keys().next().value ?? "";
  }
  constructor(
    o: Partial<Options> = {},
    rng?: () => number,
    terrain?: { world: World; fingerprint: string },
  ) {
    this.opts = roomOptions(o);
    this.fingerprint = terrain?.fingerprint ?? "";
    this.world =
      terrain?.world ??
      makeWorld(this.opts.seed, this.opts.template, this.opts.mapSize);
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
          (mapDef(this.world.template).rules.freeStart
            ? seatLimit(this.opts)
            : Math.min(seatLimit(this.opts), this.world.sites.length)),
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
      known: new Explored(this.world.width, this.world.height),
      sightKeys: new Set(),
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
      workshop: workshopProducts(this.world)[0],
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
        [...this.players.values()].every(
          (p) => (p.anchor !== undefined || Boolean(this.world.sites[p.site])) && p.connected,
        ),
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
      if (this.opts.fieldStart) p.campPlaced = false;
      else {
        clearBuildArea(this, at);
        this.owners.set(at, p.id);
      }
      this.villages.set(at, p);
      this.note(
        p,
        this.opts.fieldStart ? "Your founders have arrived. Move them and place a starting tent."
          : "Your people have arrived. Assign water carriers and foragers, then sow a field.",
      );
    }
  }
  cargoUsed(a: Party) {
    return Object.values(a.stock).reduce((total, amount) => total + amount, 0);
  }
  capacity(a: Party) {
    return a.people.length * (a.kind === "Army" ? 6 : 24) + a.stock.carts * 48;
  }
  storeAt(p: Realm, at: number) {
    if (
      dist(this.home(p), at) <= 2 ||
      (this.built(p, "Boatyard") && at === port(this, p))
    )
      return p.stock;
    return p.works.find(
      (w) => w.kind === "Field depot" && w.progress >= 1 && dist(at, w.at) <= 1,
    )?.stock;
  }
  replacePartyMember(a: Party, index: number, person: Person) {
    need(Number.isInteger(index) && index >= 0 && index < a.people.length, "Unknown formation member.");
    a.people[index] = person;
    a.rev = (a.rev ?? 0) + 1;
  }
  types(a: Party) {
    return serviceSummary(a, this.year).types;
  }
  /** `known` lets a caller leave out enemies its realm cannot see. */
  inBattle(a: Party, known: (b: Party) => boolean = () => true) {
    return (
      this.parties.some(
        (b) =>
          b.owner !== a.owner &&
          dist(a.at, b.at) <= 3 &&
          a.people.length + b.people.length >= 4 &&
          known(b),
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
  ports = new Map<number, number>();
  pathsToWork = new Map<number, Map<number, number>>();
}
