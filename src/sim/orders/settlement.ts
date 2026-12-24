import { proportional } from "../../population";
import { inside, land } from "../../settlement";
import {
  BUILDINGS,
  GOODS,
  STRIDE,
  dist,
  emptyStock,
  neighbors,
  route,
  xy,
} from "../../world";
import { choose, need, range, uid } from "../state";
import { domain, occupiedCells, place, port } from "../systems/territory";
import { damaged } from "../systems/works";
import { handleGuest } from "../systems/visitors";
import { type OrderContext } from "./context";
import { found } from "./expedition";

export const settlementOrders = {
  found({ game, p, c, at }: OrderContext) {
    return found(game, p, c, at());
  },
  place({ game, p, c, at }: OrderContext) {
    const kind = choose(c.kind, BUILDINGS);
    place(
      game,
      p,
      kind,
      at(),
      c.end === undefined
        ? undefined
        : range(c.end, 0, game.world.tiles.length - 1),
    );
    return { placed: true };
  },
  repair({ game, p }: OrderContext) {
    const hurt = p.works.filter((w) => w.progress === 1 && damaged(w));
    need(hurt.length > 0, "No wall or gate needs repair.");
    for (const work of hurt) work.mend = true;
    return;
  },
  settle({ game, p, c }: OrderContext) {
    const army = game.army(p, c.id);
    need(
      domain(game, p, army.at) ||
        (army.kind === "Vessel" &&
          game.built(p, "Boatyard") &&
          army.at === port(game, p)),
      "Bring the expedition to the settlement.",
    );
    for (const person of army.people) {
      person.at = game.home(p);
      p.people.push(person);
    }
    for (const good of GOODS) p.stock[good] += army.stock[good];
    if (army.kind === "Vessel") p.stock.boats++;
    game.removeParty(army);
    return {};
  },
  build({ game, p, c, at }: OrderContext) {
    const kind = choose(c.kind, BUILDINGS),
      base = game.home(p);
    const remote = kind === "Watchtower" || kind === "Field depot";
    if (kind === "Walls")
      need(
        game.built(p, "Housing") && game.built(p, "Gate"),
        "Build housing and a gate before surrounding the town with walls.",
      );
    let pos = remote ? at() : base;
    const occupied = occupiedCells(game);
    const free = (v: number) =>
      inside(game.world, v) && land(game.world, v) && !occupied.has(v);
    if (!remote) {
      const center = xy(base);
      if (kind === "Housing") pos = base - 4;
      if (
        ["Smithy", "Workshop", "Stable", "Barracks", "Granary"].includes(kind)
      )
        pos = (center.z + 2) * STRIDE + center.x + 4;
      if (kind === "Gate" || kind === "Walls")
        pos = (center.z + 7) * STRIDE + center.x;
      if (kind === "Boatyard") pos = port(game, p);
      need(
        !p.works.some((w) => w.kind === kind),
        "This district is already planned.",
      );
      const options: number[] = [];
      for (let i = 0; i < game.world.tiles.length; i++)
        if (
          dist(kind === "Boatyard" ? pos : base, i) <=
            (kind === "Boatyard" ? 1 : 10) &&
          free(i)
        )
          options.push(i);
      options.sort((a, b) => dist(pos, a) - dist(pos, b));
      const selected = options.find(
        (v) => kind !== "Boatyard" || neighbors(v).includes(port(game, p)),
      );
      need(selected !== undefined, "No suitable building site.");
      pos = selected;
    }
    need(
      free(pos) &&
        (kind === "Boatyard" || dist(base, pos) <= 12) &&
        route(game.world, base, pos),
      "Choose reachable free land within nine tiles.",
    );
    p.works.push({ kind, at: pos, progress: 0, stock: emptyStock() });
    return;
  },
  gatePolicy({ game, p, c }: OrderContext) {
    need(game.built(p, "Gate"), "Build a gate first.");
    need(typeof c.open === "boolean", "Choose an open or closed gate.");
    p.gateOpen = c.open;
    return;
  },
  guest({ game, p, c }: OrderContext) {
    handleGuest(game, p, c);
    return;
  },
  send({ game, p, id, c }: OrderContext) {
    need(game.built(p, "Gate"), "Build a gate first.");
    const q = game.getRealm(String(c.target)),
      n = range(c.n, 2, 24);
    need(
      q !== p && !q.out && game.built(q, "Gate"),
      "Choose another active settlement with a gate.",
    );
    const people = proportional(
      p.people.filter((v) => game.adult(v) && v.job === "Idle"),
      n,
    );
    need(people.length === n, "Assign enough adults to Idle.");
    const sent = new Set(people);
    p.people = p.people.filter((v) => !sent.has(v));
    const travel = Math.ceil(dist(game.home(p), game.home(q)) / 3);
    q.guests.push({
      id: uid(),
      count: n,
      origin: id,
      people,
      special: "",
      phase: "approach",
      due: Math.ceil((game.time + travel) / 60) * 60,
      inspected: false,
      report: "",
      year: p.year,
    });
    game.note(p, "The group has departed your command.");
    return;
  },
};
