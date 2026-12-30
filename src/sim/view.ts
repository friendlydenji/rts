import { jobsOn } from "../mapdefs";
import {
  ageStrength,
  cohortCounts,
  type Cohort,
} from "../population";
import {
  REGISTER_SIZE,
  TROOPS,
  climate,
  dist,
  policy,
  seasonAt,
  stepSeconds,
} from "../world";
import { paceOf } from "../mapdefs";
import { GameState, efficiency, type Party, type Realm } from "./state";
import { serviceSummary } from "./service-summary";
import { detects as noticed, hidden, spotters } from "./concealment";
import { domain, townRadius } from "./systems/territory";
import { cleared } from "./systems/forestry";
import { jobs } from "./systems/works";
import { resourceViews, type ResourceView } from "./systems/resources";

export function sightSources(game: GameState, p: Realm): [number, number][] {
  const sources: [number, number][] = [];
  for (const town of game.towns(p.id)) {
    sources.push([
      town.campPlaced === false ? town.people[0]?.at ?? game.home(town) : game.home(town),
      game.opts.fieldStart ? 22 : game.regionCells.has(town) || game.built(town, "Walls")
        ? 19
        : game.built(town, "Housing")
          ? 13
          : 9,
    ]);
    for (const work of town.works)
      if (work.kind === "Watchtower" && work.progress === 1)
        sources.push([work.at, 6]);
  }
  for (const party of game.parties)
    if (party.owner === p.id)
      sources.push([
        party.at,
        Math.min(14, Math.round(6 * paceOf(game.world))),
      ]);
  return sources;
}
export function canSee(game: GameState, p: Realm, at: number) {
  return sightSources(game, p).some(
    ([origin, radius]) => dist(origin, at) <= radius,
  );
}
/** Forest this realm has seen cut or regrowing, nearest its home first, as [cell, density] pairs. */
function forestSeen(game: GameState, realm: Realm): [number, number][] {
  if (!game.forest.size) return [];
  const home = game.home(realm);
  // A realm also sees the forest its own woodcutters are working, even beyond its sight.
  const worked = new Set<number>();
  for (const town of game.towns(realm.id)) for (const v of town.people) if (v.cut !== undefined) worked.add(v.cut);
  return [...game.forest]
    .filter(([at]) => realm.known.has(at) || worked.has(at))
    .sort((a, b) => dist(home, a[0]) - dist(home, b[0]) || a[0] - b[0])
    .slice(0, 6000)
    .map(([at, density]) => [at, Math.round(density * 100) / 100]);
}

/** Whether `p` can make out party `a`: in sight, and not hiding from it. */
export function detects(
  game: GameState,
  p: Realm,
  a: Party,
  sight = sightSources(game, p),
  watchers?: readonly (readonly [number, number])[],
) {
  return noticed(game, p, a, sight, watchers);
}
/** An engagement as `p` can tell it: enemies it cannot see do not count. */
export function fighting(game: GameState, p: Realm, a: Party) {
  const sight = sightSources(game, p), watchers = spotters(game, p);
  return game.inBattle(a, (b) => !hidden(game, b) || noticed(game, p, b, sight, watchers));
}
const CONTACT_MEMORY_SECONDS = 30;

const resourceMemory = new WeakMap<Realm, Map<string, ResourceView>>();
function rememberedResources(game: GameState, realm: Realm) {
  const towns = game.towns(realm.id);
  const current = resourceViews(game, sightSources(game, realm), new Set([
    ...towns.flatMap(town => town.people.flatMap(v => v.gathering?.node ? [v.gathering.node] : [])),
    ...game.parties.flatMap(party => party.owner === realm.id && party.gathering ? [party.gathering.node] : []),
  ]));
  let memory = resourceMemory.get(realm);
  if (!memory) {
    memory = new Map();
    resourceMemory.set(realm, memory);
  }
  for (const node of current) memory.set(node.id, node);
  const home = realm.campPlaced === false ? realm.people[0]?.at ?? game.home(realm) : game.home(realm);
  return [...memory.values()].sort((a, b) => dist(a.at, home) - dist(b.at, home)).slice(0, 750);
}

export function view(
  game: GameState,
  id: string,
  registerPage = 0,
  selectedTown?: number,
) {
  const realm = game.getRealm(id);
  const p = game.towns(id).find((v) => game.home(v) === selectedTown) ?? realm;
  const members = [...game.players.values()].map((q) => ({
    id: q.id,
    name: q.name,
    site: q.site,
    /** A fortress placed off the landmarks: where, what it is called and how far its water, wood and stone are, or -1 where there is none near. */
    at: q.anchor,
    hold: q.townName,
    reach: q.resources && q.anchor !== undefined
      ? ([q.resources.water, q.resources.wood, q.resources.stone] as const).map((v) =>
          v === q.anchor ? -1 : dist(q.anchor!, v),
        )
      : undefined,
    out: q.out,
    connected: q.connected,
    gate: game.built(q, "Gate"),
  }));
  const base = {
    opts: game.opts,
    mapHash: game.fingerprint,
    you: id,
    host: game.host,
    members,
    time: game.time,
    active: game.active,
    ended: game.ended,
    winner: game.winner,
  };
  if (!game.active || realm.out) return { ...base, realm: null };
  const sight = sightSources(game, p);
  const visible = (at: number) =>
    sight.some(([origin, radius]) => dist(origin, at) <= radius);
  const contacts = [...p.seen.entries()]
    .filter(([, v]) => game.time - v.time <= CONTACT_MEMORY_SECONDS)
    .map(([key, v]) => ({ ...v, live: v.time === game.time, key }));
  const own = game.parties
    .filter((a) => a.owner === id)
    .map((a) => {
      const summary = serviceSummary(a, game.year);
      return {
        id: a.id,
        name: a.name,
        at: a.at,
        kind: a.kind,
        fieldWorking: Boolean(a.gathering || a.building !== undefined || a.farming !== undefined || a.harvestLoad),
        people: a.people.length,
        stock: a.stock,
        capacity: game.capacity(a),
        mission: a.mission,
        formation: a.formation,
        path: a.path.slice(0, 160),
        destination: a.destination,
        insideTown: game
          .towns(id)
          .filter(
            (t) =>
              domain(game, t, a.at) ||
              (a.kind === "Vessel" &&
                t.works.some(
                  (w) =>
                    w.kind === "Boatyard" && w.progress === 1 && w.port === a.at,
                )),
          )
          .map((t) => game.home(t))[0],
        leavesTown: a.path.length > 0,
        eta: Math.ceil(
          a.path.reduce(
            (state, next) => {
              state.seconds += stepSeconds(
                game.world,
                state.from,
                next,
                a.kind === "Vessel",
                climate(game.world, state.from, game.time),
                a.exhaustion > 30,
                realm.known.has(state.from) && realm.known.has(next),
                a.guerrilla ? { people: a.people.length, convoy: a.kind === "Convoy" } : undefined,
                cleared(game, next),
              );
              state.from = next;
              return state;
            },
            { from: a.at, seconds: 0 },
          ).seconds,
        ),
        battle: fighting(game, realm, a),
        guerrilla: Boolean(a.guerrilla),
        hidden: hidden(game, a),
        types: summary.types,
        hull: a.hull,
        rations: summary.rations,
        ageStrength: (100 * summary.rations) / a.people.length,
        nearDeath: summary.nearDeath,
      };
    });
  const workforce = jobsOn(game.world).map((job) => ({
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
  const home = game.home(p);
  for (const person of p.people) {
    if (!game.adult(person)) children++;
    else {
      const row = totals.get(person.job);
      if (row) {
        row.adults++;
        row.proficient += Number(person.trade === person.job);
        row.efficiencySum +=
          efficiency(person) * ageStrength(game.year - person.cohort.born);
      }
    }
    gifted += Number(person.trait !== "Ordinary");
    if (!domain(game, p, person.at)) residentsAway++;
    else if (game.adult(person)) homeAdults++;
    tiles.set(person.at, Math.min(3, (tiles.get(person.at) ?? 0) + 1));
  }
  let deployedAway = 0;
  for (const group of game.parties)
    if (group.owner === id) {
      if (!domain(game, p, group.at)) deployedAway += group.people.length;
      else homeAdults += serviceSummary(group, game.year).adults;
    }
  const civilianCohorts = cohortCounts(p.people);
  const serviceCohorts = new Map<Cohort, { army: number; convoy: number }>();
  for (const group of game.parties)
    if (group.owner === id) {
      for (const [cohort, count] of serviceSummary(group, game.year).cohorts) {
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
      age: game.year - cohort.born,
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
      town: game.home(p),
      towns: game.towns(id).map((t) => ({
        at: game.home(t),
        campPlaced: t.campPlaced,
        foundersAt: t.campPlaced === false ? t.people[0]?.at : undefined,
        name: t.townName ?? game.world.sites[t.site]?.name ?? "Fortress",
        population: t.people.length,
        garrison:
          t.people.filter((v) => TROOPS.includes(v.trade) && game.adult(v))
            .length +
          game.parties
            .filter(
              (a) =>
                a.owner === id &&
                a.kind === "Army" &&
                domain(game, t, a.at) &&
                !a.path.length,
            )
            .reduce((n, a) => n + a.people.length, 0),
        food: t.stock.food,
        water: t.stock.water,
        radius: townRadius(game, t),
        region: game.townWalls.get(t)?.cells ?? [],
        opening: game.townWalls.get(t)?.opening,
        fortified: game.regionCells.has(t),
        housing: t.works.find((w) => w.kind === "Housing" && w.progress === 1)
          ?.at,
        works: t.works.map(({ stock, ...w }) => w),
        crops: t.crops,
      })),
      residentGroups: game.towns(id).flatMap((town) => {
        const home = game.home(town);
        const cells = new Map<number, number>();
        for (const person of town.people)
          if (game.adult(person) && domain(game, town, person.at)) cells.set(person.at, (cells.get(person.at) ?? 0) + 1);
        return [...cells].map(([at, count]) => ({id: `residents:${home}:${at}`, at, count}));
      }),
      civilians: game.towns(id).flatMap((t) =>
        t.people
          .filter((v) => game.adult(v) && !domain(game, t, v.at))
          .map((v) => ({
            id: v.id,
            at: v.at,
            job: v.job,
            town: game.home(t),
          })),
      ),
      resourceNodes: game.opts.fieldStart ? rememberedResources(game, realm) : [],
      stock: p.stock,
      population: p.people.length,
      children,
      gifted,
      homeAdults,
      deployedAway,
      residentsAway,
      workforce,
      occupiedTiles: [...tiles.entries()],
      buildingWorkers: game.towns(id).flatMap(town =>
        jobs(game, town).flatMap(({ at }) =>
          town.people.filter(person => person.job === "Builder" && person.at === at && game.adult(person))
            .slice(0, 3).map(person => ({ id: person.id, at, town: game.home(town) }))),
      ),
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
        p.resources ?? game.world.sites[p.site],
        game.opts.population,
      ),
      sick: p.sick > game.time,
      strain: p.strain,
      tech: p.tech,
      births: p.births,
      ageDeaths: p.ageDeaths,
      cohorts,
      gateOpen: p.gateOpen,
      workshop: p.workshop,
      weather: climate(game.world, game.home(p), game.time),
      forecast: climate(
        game.world,
        game.home(p),
        seasonAt(game.world, game.time).next,
      ),
      forest: forestSeen(game, realm),
      score: realm.score,
      held: realm.held,
      streak: game.streak,
      control: [...game.owners.entries()].filter(
        ([at]) => game.world.objectives.includes(at) || visible(at),
      ),
      foreignTowns: game
        .towns()
        .filter((q) => q.id !== id && visible(game.home(q)))
        .map((q) => ({
          at: game.home(q),
          owner: q.id,
          housing: q.works.find(
            (w) => w.kind === "Housing" && w.progress === 1 && visible(w.at),
          )?.at,
          walls: q.works.some(
            (w) =>
              w.kind === "Walls" && w.progress === 1 && w.end === undefined,
          ),
        })),
      foreignWorks: game
        .towns()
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
