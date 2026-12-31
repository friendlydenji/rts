import { gunsEnabled } from "../../mapdefs";
import { ageStrength } from "../../population";
import { buildingCost, cellCost, cellHp, cliff, LABOR, laborOf } from "../../settlement";
import {
  TROOPS,
  climate,
  dist,
  neighbors,
  route,
  type Building,
  type Good,
  type Job,
  type Weather,
} from "../../world";
import {
  type Crop,
  type HarvestLoad,
  GameState,
  efficiency,
  stockAdd,
  type Person,
  type Realm,
  type Works,
} from "../state";
import { rationUnits } from "./demography";
import { territoryChanged } from "./territory";
import { cutTarget, FOREST, forestryOn } from "./forestry";
import { assignSource, dropOff, gatherAt, partyEffort } from "./gathering";
import { damaged, destroyed, jobs, mendTarget } from "./works";

const cropWeather: Partial<Record<Weather, number>> = {
  Rain: 1.25,
  Drought: 0.5,
  Snow: 0.38,
  Blizzard: 0.20,
};

export function economy(game: GameState, p: Realm) {
  const home = game.home(p),
    site = p.resources ?? game.world.sites[p.site],
    weather = climate(game.world, home, game.time);
  const cap = game.built(p, "Granary")
    ? Infinity
    : Math.max(12, p.people.length * 2);
  const farm = p.crops[0],
    tasks = jobs(game, p);
  let builders = 0;
  const gather = (v: Person, at: number, k: Good, amount: number) => {
    if (v.load > 0) {
      if (v.at !== home) {
        moveWorker(game, v, home);
        return;
      }
      stockAdd(p.stock, k, Math.min(v.load, Math.max(0, cap - p.stock[k])));
      v.load = 0;
      return;
    }
    if (v.at !== at) {
      moveWorker(game, v, at);
      return;
    }
    v.load = amount;
  };
  const moved = (v: Person, to: number) => {
    if (v.at === to) return true;
    moveWorker(game, v, to);
    return false;
  };
  const year = game.year;
  const guns = gunsEnabled(game.world);
  const workshop = guns ? p.workshop : "carts";
  for (const v of p.people) {
    if (v.harvestLoad) {
      const load = v.harvestLoad;
      if (moved(v, dropOff(game, p, "food"))) {
        p.stock.food += load.food;
        p.stock[load.kind] += load.seed;
        v.harvestLoad = undefined;
      }
      continue;
    }
    if (v.gathering?.load && !["Forager", "Fisher", "Water carrier", "Woodcutter", "Mason"].includes(v.job)) {
      gatherAt(game, p, v, v.gathering, 0, cap);
      if (!v.gathering.load) v.gathering = undefined;
      continue;
    }
    if (v.job === "Idle" || (!guns && v.job === "Gunner")) continue;
    const strength = ageStrength(year - v.cohort.born);
    if (!strength) continue;
    const e =
      efficiency(v) *
      strength *
      (p.sick > game.time ? 0.65 : 1) *
      (v.trait === "Dexterous" ? 1.1 : 1);
    let working = true;
    if (
      ["Forager", "Fisher", "Water carrier", "Woodcutter", "Mason"].includes(
        v.job,
      )
    ) {
      if (game.opts.fieldStart) {
        // A source the game picked is replaced when it runs dry; player orders stay put.
        const retry = v.gathering?.auto && v.gathering.depleted && !v.gathering.load && game.time % 10 === 0;
        if (!v.gathering || retry || (!v.gathering.node && !v.gathering.load && !v.gathering.depleted)) assignSource(game, p, v);
        working = v.gathering ? gatherAt(game, p, v, v.gathering, e, cap) : false;
      } else {
        if (v.job === "Fisher")
          gather(
            v,
            site.water,
            "food",
            3.5 * e * (weather === "Storm" || weather === "Blizzard" ? 0.35 : 1),
          );
        if (v.job === "Forager") gather(v, site.forage, "food", 3 * e);
        if (v.job === "Water carrier")
          gather(
            v,
            site.water,
            "water",
            4 * e * (weather === "Drought" ? 0.6 : 1),
          );
        if (v.job === "Woodcutter") {
          if (!forestryOn(game)) gather(v, site.wood, "wood", 2 * e);
          else {
            const tree = cutTarget(game, p, v);
            if (tree === undefined) working = false;
            else gather(v, tree, "wood", FOREST.load * e);
          }
        }
        if (v.job === "Mason") gather(v, site.stone, "stone", 1.5 * e);
      }
    } else if (v.job === "Farmer") {
      const field = v.farming === undefined ? farm : p.crops.find(crop => crop.at === v.farming);
      if (field && moved(v, field.at)) working = tend(field, v, e, weather);
      else working = false;
    } else if (v.job === "Builder") {
      // Builders spread over the jobs in turn. Each adds its efficiency to the labor done.
      const job = v.building === undefined ? (tasks.length ? tasks[builders++ % tasks.length] : undefined)
        : tasks.find(task => task.work.at === v.building);
      if (job && moved(v, job.at)) {
        working = job.repair ? mend(game, p, job.work, e) > 0 : construct(game, p, job.work, e);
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
        if (game.time % 30 === 0 && p.stock.food >= 2) {
          p.stock.food -= 2;
          p.stock.horses++;
          if (p.stock.sheep >= 2) p.stock.sheep++;
        }
        if (p.stock.sheep >= 2 && game.time % 15 === 0) p.stock.food += 2;
      } else {
        const product =
          v.job === "Blacksmith"
            ? "arms"
            : v.job === "Artificer"
              ? workshop
              : "boats";
        const step = (e * (p.tech ? 1.25 : 1)) / (product === "arms" ? 8 : 18);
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
        game.note(p, "Training completed: " + v.job + ".");
      }
    }
  }
  if (game.opts.fieldStart)
    for (const party of game.parties) {
      if (party.town !== home || party.owner !== p.id) continue;
      if (party.harvestLoad) {
        const destination = dropOff(game, p, "food");
        if (party.at === destination) {
          p.stock.food += party.harvestLoad.food;
          p.stock[party.harvestLoad.kind] += party.harvestLoad.seed;
          party.harvestLoad = undefined;
        } else moveWorker(game, party, destination);
      } else if (party.farming !== undefined) {
        const field = p.crops.find(crop => crop.at === party.farming);
        if (!field) {
          party.farming = undefined;
          party.destination = undefined;
        } else if (party.at !== field.at) moveWorker(game, party, field.at);
        else tend(field, party, partyEffort(game, party.people, "Farmer"), weather);
      } else if (party.building !== undefined) {
        const job = tasks.find(task => !task.repair && task.work.at === party.building);
        if (!job || job.work.progress >= 1) {
          party.building = undefined;
          party.destination = undefined;
        } else if (party.at !== job.at) moveWorker(game, party, job.at);
        else construct(game, p, job.work, partyEffort(game, party.people, "Builder"));
      }
      if (party.harvestLoad || party.farming !== undefined || party.building !== undefined)
        for (const member of party.people) member.at = party.at;
    }
  if (game.opts.fieldStart) {
    for (const field of p.crops) if (field.growth >= 1 && field.harvestedFood === undefined) {
      const quantity = harvestQuantity(game, field);
      field.harvestedFood = Math.floor((quantity * p.harvest) / 100);
      field.harvestedSeed = quantity - field.harvestedFood;
      game.note(p, "Harvest ready to be carried to storage.", field.at);
    }
    p.crops = p.crops.filter(field => field.harvestedFood !== 0 || field.harvestedSeed !== 0);
  }
  if (!game.opts.fieldStart && farm && farm.growth >= 1) {
    const quantity = harvestQuantity(game, farm);
    const food = Math.floor((quantity * p.harvest) / 100);
    p.stock.food += food;
    p.stock[farm.kind] += quantity - food;
    p.crops.shift();
    game.note(p, `Harvest: ${food} food, ${quantity - food} seed retained.`, farm.at);
  }
  if (game.time % 10 === 0) {
    const ration = rationUnits(game, p.people) * 0.105,
      short = p.stock.food < ration || p.stock.water < ration * 1.3;
    p.stock.food = Math.max(0, p.stock.food - ration);
    p.stock.water = Math.max(0, p.stock.water - ration * 1.3);
    p.strain = short ? p.strain + 10 : Math.max(0, p.strain - 10);
    if (p.strain >= 150 && p.people.length) {
      p.people.pop();
      p.strain = 105;
      game.note(p, "Prolonged shortages cost one resident.");
    }
  }
}
function harvestQuantity(game: GameState, field: Crop) {
  return Math.floor(field.quantity * 4 * game.world.tiles.fertility[field.at] * (field.kind === "rye" ? 1.2 : 1));
}

function tend(field: Crop, worker: { harvestLoad?: HarvestLoad }, effort: number, weather: Weather) {
  if (effort <= 0) return false;
  if (field.harvestedFood === undefined) {
    field.growth += effort * 0.005 * (cropWeather[weather] ?? 1);
    return true;
  }
  const seeds = field.harvestedSeed ?? 0;
  const total = field.harvestedFood + seeds;
  if (total <= 0) return false;
  const fraction = Math.min(1, (4 * effort) / total);
  const food = field.harvestedFood * fraction;
  const seed = seeds * fraction;
  worker.harvestLoad = { kind: field.kind, food, seed };
  field.harvestedFood -= food;
  field.harvestedSeed = seeds - seed;
  return true;
}

function construct(game: GameState, p: Realm, work: Works, effort: number) {
  const [wood, stone] = buildingCost(work);
  const step = Math.min(
    1 - work.progress,
    effort / laborOf(work),
    wood ? p.stock.wood / wood : Infinity,
    stone ? p.stock.stone / stone : Infinity,
  );
  p.stock.wood = Math.max(0, p.stock.wood - step * wood);
  p.stock.stone = Math.max(0, p.stock.stone - step * stone);
  work.progress += step;
  if (step > 0 && work.progress >= 0.999999) {
    work.progress = 1;
    if (work.kind === "Walls" || work.kind === "Gate") territoryChanged(game);
    game.note(p, work.kind + " is ready.", work.at);
  }
  return step > 0;
}

/** One builder's second of repair on the wall or gate cell that most needs it. Returns the share of a cell mended. */
function mend(game: GameState, p: Realm, work: Works, e: number) {
  const target = mendTarget(game, work);
  if (!target) return 0;
  const hp = cellHp(work.kind),
    [wood, stone] = cellCost(work.kind),
    labor = work.kind === "Gate" ? LABOR.Gate : LABOR.Walls,
    lost = work.damage![target.cell];
  const share = Math.min(
    lost / hp,
    e / labor,
    wood ? p.stock.wood / wood : Infinity,
    stone ? p.stock.stone / stone : Infinity,
  );
  p.stock.wood = Math.max(0, p.stock.wood - share * wood);
  p.stock.stone = Math.max(0, p.stock.stone - share * stone);
  work.damage![target.cell] = lost - share * hp;
  if (work.damage![target.cell] > 1e-6) return share;
  delete work.damage![target.cell];
  if (destroyed(work, target.cell)) {
    work.cells!.push(target.cell);
    territoryChanged(game);
  }
  if (!damaged(work)) {
    work.mend = false;
    game.note(p, work.kind + " repaired.", work.at);
  }
  return share;
}

export function moveWorker(game: GameState, v: { at: number }, to: number) {
  if (
    dist(v.at, to) === 1 &&
    !game.barriers.has(to) &&
    !cliff(game.world, to)
  ) {
    v.at = to;
    return;
  }
  const target =
    game.world.tiles.ground(to) === "river"
      ? neighbors(to)
          .filter((n) => game.world.tiles.ground(n) !== "river")
          .sort((a, b) => dist(v.at, a) - dist(v.at, b))[0]
      : to;
  if (target !== undefined) {
    let directions = game.pathsToWork.get(target);
    if (!directions) {
      directions = new Map();
      game.pathsToWork.set(target, directions);
    }
    if (!directions.has(v.at)) {
      let from = v.at;
      for (const step of route(
        game.world,
        from,
        target,
        { blocked: (at) => game.barriers.has(at) || cliff(game.world, at) },
      ) ?? []) {
        directions.set(from, step);
        from = step;
      }
    }
    const next = directions.get(v.at);
    if (next !== undefined) v.at = next;
  }
}
