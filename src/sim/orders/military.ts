import { interruptFieldWork } from "../systems/gathering";
import { marchPath } from "../systems/knowledge";
import { proportional } from "../../population";
import { GOODS, dist, emptyStock, xy } from "../../world";
import { type Party, type FormationOrder, choose, need, range, uid } from "../state";
import { guerrillaOn, hidden } from "../concealment";
import { port } from "../systems/territory";
import { detects, fighting } from "../view";
import { type OrderContext } from "./context";
import { dispatch, form, moveGroup } from "./expedition";

export const militaryOrders = {
  dispatch({ game, p, c, at }: OrderContext) {
    return { selectMany: dispatch(game, p, c, at()) };
  },
  moveGroup({ game, p, c, at }: OrderContext) {
    return moveGroup(game, p, c, at());
  },
  formation({ game, p, c, at }: OrderContext) {
    const ids = c.ids;
    need(Array.isArray(ids) && ids.length > 0 && ids.length <= 150 &&
      ids.every(id => typeof id === "string"), "Select your own people.");
    const end = xy(at()), start = xy(range(c.from, 0, game.world.tiles.length - 1));
    const dx = end.x - start.x, dz = end.z - start.z;
    need(start.x < game.world.width && (dx || dz), "Drag across two different positions.");
    const formation: FormationOrder = {
      shape: choose(c.shape, ["line", "arc", "column"] as const),
      width: Math.max(2, Math.min(28, Math.hypot(dx, dz))),
      yaw: Math.atan2(-dz, dx),
    };
    const groups = ids.filter(id => id.startsWith("civil:") || id.startsWith("residents:"));
    const parties = ids.filter(id => !groups.includes(id)).map(id => game.army(p, id));
    const result = groups.length ? moveGroup(game, p, { ...c, ids: groups }, at()) : undefined;
    const created = new Set(Object.values(result?.replacements ?? {}));
    for (const party of game.parties)
      if ((parties.includes(party) || created.has(party.id)) && party.kind !== "Vessel")
        party.formation = formation;
    return result ?? {};
  },
  form({ game, p, c }: OrderContext) {
    form(game, p, c);
    return;
  },
  order({ game, p, c, at }: OrderContext) {
    const a = game.army(p, c.id),
      mission = choose(c.mission, [
        "March",
        "Hold",
        "Return",
        "Escort",
        "Engage",
      ] as const);
    let dest =
      mission === "Return"
        ? game.home(p)
        : mission === "Hold" || mission === "Escort"
          ? a.at
          : at();
    if (mission === "Return" && a.kind === "Vessel") dest = port(game, p);
    let escort = "";
    if (mission === "Escort") {
      const subject = game.army(p, c.target);
      need(subject !== a, "Choose another formation.");
      escort = subject.id;
      dest = subject.at;
    }
    const path = mission === "Hold" ? [] : marchPath(game, p, a.at, dest, a.kind === "Vessel");
    need(path, "No traversable route.");
    interruptFieldWork(a);
    a.marchGroup = undefined;
    a.enemy = undefined;
    a.destination = dest;
    a.target = escort;
    a.path = path;
    a.pathSurvey = undefined;
    a.travelCredit = 0;
    a.escortDestination = escort ? dest : undefined;
    a.mission = mission;
    return;
  },
  land({ game, p, c, at }: OrderContext) {
    const a = game.army(p, c.id),
      n = range(c.n, 1, a.people.length - 1),
      to = at();
    need(
      a.kind === "Vessel" &&
        dist(to, a.at) === 1 &&
        game.world.tiles.ground(to) !== "river",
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
    game.parties.push(landing);
    return;
  },
  board({ game, p, c }: OrderContext) {
    const a = game.army(p, c.id),
      ship = game.army(p, c.target);
    need(
      a.kind === "Army" && ship.kind === "Vessel" && dist(a.at, ship.at) <= 1,
      "Bring the company alongside a friendly vessel.",
    );
    ship.people = ship.people.concat(a.people);
    for (const k of GOODS) ship.stock[k] += a.stock[k];
    game.removeParty(a);
    return;
  },
  load({ game, p, c }: OrderContext) {
    const a = game.army(p, c.id),
      food = range(c.food, 0, 999),
      water = range(c.water, 0, 999);
    const store = game.storeAt(p, a.at);
    need(store, "Move next to your settlement or depot first.");
    need(
      store.food >= food &&
        store.water >= water &&
        game.cargoUsed(a) + food + water <= game.capacity(a),
      "Insufficient stock or carrying space.",
    );
    store.food -= food;
    store.water -= water;
    a.stock.food += food;
    a.stock.water += water;
    return;
  },
  deliver({ game, p, c }: OrderContext) {
    const a = game.army(p, c.id);
    const dest =
      c.target === "depot"
        ? p.works.find(
            (w) =>
              w.kind === "Field depot" &&
              w.progress >= 1 &&
              dist(w.at, a.at) <= 1,
          )
        : game.army(p, c.target);
    need(
      dest && dest !== a && dist(dest.at, a.at) <= 1,
      "Move beside the recipient first.",
    );
    let space =
      "kind" in dest && "people" in dest
        ? game.capacity(dest) - game.cargoUsed(dest)
        : Infinity;
    for (const k of ["water", "food"] as const) {
      const n = Math.min(a.stock[k], Math.max(0, space));
      a.stock[k] -= n;
      dest.stock[k] += n;
      space -= n;
    }
    return;
  },
  split({ game, p, c }: OrderContext) {
    const a = game.army(p, c.id),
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
    game.parties.push(b);
    return { select: b.id };
  },
  merge({ game, p, c }: OrderContext) {
    const a = game.army(p, c.id),
      b = game.army(p, c.target);
    need(
      a !== b &&
        a.kind === "Army" &&
        b.kind === "Army" &&
        dist(a.at, b.at) <= 1,
      "Bring two land armies together.",
    );
    a.people = a.people.concat(b.people);
    for (const k of GOODS) a.stock[k] += b.stock[k];
    a.guerrilla = Boolean(a.guerrilla && b.guerrilla);
    a.exposedUntil = Math.max(a.exposedUntil ?? 0, b.exposedUntil ?? 0);
    game.parties = game.parties.filter((v) => v !== b);
    if (p.command === b.id) p.command = a.id;
    return;
  },
  stance({ game, p, c }: OrderContext) {
    need(guerrillaOn(game), "Guerrilla march is not used on this map.");
    need(typeof c.guerrilla === "boolean", "Choose guerrilla or normal march.");
    const ids = c.ids ?? [c.id];
    need(Array.isArray(ids) && ids.length > 0 && ids.length <= 150 &&
      ids.every(id => typeof id === "string"), "Select your own formations.");
    const parties = ids.map(id => game.army(p, id));
    for (const party of parties) party.guerrilla = c.guerrilla;
    return;
  },
  scout({ game, p, id, c }: OrderContext) {
    const a = game.army(p, c.id);
    need(
      a.people.some((v) => v.job === "Scout"),
      "A trained scout is required.",
    );
    const realm = game.getRealm(id);
    const contacts = game.parties.filter(
      (v) => v.owner !== id && dist(a.at, v.at) <= 5 && (!hidden(game, v) || detects(game, realm, v)),
    );
    need(contacts.length, "No formation within scouting range.");
    need((a.scoutReady ?? 0) <= game.time, "Scouts are still returning.");
    a.scoutReady = game.time + 20;
    for (const b of contacts) {
      const estimate = b.people.length * (0.7 + game.rng() * 0.65);
      const width = estimate < 20 ? 5 : 10,
        low = Math.max(1, Math.floor(estimate / width) * width),
        high = low + width;
      game.note(
        p,
        `Scouts estimate ${low}–${high} people. ${game.types(b).join(", ")}.`,
        b.at,
      );
    }
    return;
  },
  dive({ game, p, id, c }: OrderContext) {
    const a = game.army(p, c.id);
    need(
      a.people.some((v) => v.job === "Diver"),
      "A trained diver is required.",
    );
    const realm = game.getRealm(id);
    const b = game.parties.find(
      (v) =>
        v.owner !== id && v.kind === "Vessel" && dist(a.at, v.at) <= 1 && (!hidden(game, v) || detects(game, realm, v)),
    );
    need(b, "Move alongside an enemy vessel.");
    need(game.time >= a.next, "Formation is recovering.");
    a.next = game.time + 12;
    a.dive = { target: b.id, due: game.time + 6 };
    game.note(p, "Divers are approaching the hull.", b.at);
    return;
  },
  command({ game, p, realm, c }: OrderContext) {
    if (c.id === "") {
      realm.command = "";
      return;
    }
    const a = game.army(p, c.id);
    need(fighting(game, realm, a), "Take command during a major engagement or siege.");
    realm.command = a.id;
    return;
  },
  disband({ game, p, c }: OrderContext) {
    const a = game.army(p, c.id);
    need(
      dist(a.at, game.home(p)) <= 2 ||
        (a.kind === "Vessel" && a.at === port(game, p)),
      "Return home before standing down.",
    );
    for (const v of a.people) {
      v.at = game.home(p);
      p.people.push(v);
    }
    for (const k of GOODS) p.stock[k] += a.stock[k];
    if (a.kind === "Vessel") p.stock.boats++;
    game.removeParty(a);
    return;
  },
};
