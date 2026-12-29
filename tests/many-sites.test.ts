import { Explored } from "../src/world/explored";
import assert from "node:assert/strict";
import { test, type TestContext } from "node:test";
import { maxPlayers } from "../src/mapdefs";
import { manySitesFixture } from "../src/mapdefs/many-sites-fixture";
import { parseRecipe } from "../src/mapdefs/schema";
import { Game } from "../src/sim";
import { RuleError } from "../src/sim/state";
import { SEASON, xy } from "../src/world";
import { rasterizeRecipe } from "../src/world/raster";
import { deriveScene } from "../web/core/scene";
import { Minimap } from "../web/ui/minimap";
import { lobby, type PanelState } from "../web/ui/panels";

const claims = [0, 8, 9, 10, 12, 13];
const seed = 76392;
function create() {
  const game = new Game({
    template: manySitesFixture.id, mode: "Territorial Control", population: 8, seed,
  }, () => 0.5);
  const realms = claims.map((_, i) => game.add(String(i), `Lord ${i + 1}`));
  return { game, world: game.world, realms };
}
function claimAll(game: Game) {
  for (const [seat, site] of claims.entries()) game.action(String(seat), { op: "claim", site });
}
function lobbyFor(game: Game, activeSite: number) {
  const ui: PanelState = {
    world: game.world, setup: "create", tab: "People", selected: -1,
    land: activeSite, unit: "", connected: true, roomId: "TEST",
  };
  return lobby(game.view("0"), ui);
}

test("six seats can choose from fourteen sites and the lobby lists every site", () => {
  const { game, world, realms } = create();
  assert.equal(world.sites.length, 14);
  assert.equal(world.objectives.length, 12);
  assert.equal(maxPlayers(world.template, world.width), 6);
  assert.equal(game.opts.mapSize, 128);
  assert.throws(() => new Game({ template: world.template, mapSize: 384 }), RuleError);
  assert.throws(() => game.add("extra", "Extra"), RuleError);
  for (const invalid of [-1, 14, 13.5])
    assert.throws(() => game.action("0", { op: "claim", site: invalid }), RuleError);
  game.action("0", { op: "claim", site: 13 });
  assert.throws(() => game.action("1", { op: "claim", site: 13 }), /Land already claimed/);
  const pending = lobbyFor(game, 13);
  assert.equal([...pending.matchAll(/data-site="\d+"/g)].length, world.sites.length);
  assert.match(pending, /class="sitebtn selected" data-site="13"/);
  assert.match(pending, /All seats must be connected and claim land/);

  claimAll(game);
  assert.match(lobbyFor(game, 0), /data-site="13" disabled/);
  assert.match(lobbyFor(game, 0), /data-action="start"/);
  const preview = deriveScene(world, game.view("0"), { selection: { units: [], route: [] } });
  assert.equal(preview.pieces.filter((piece) => piece.kind === "flag").length, 14 + 11);
  game.action("0", { op: "start" });
  assert.equal(game.towns().length, 6);
  for (const [seat, realm] of realms.entries()) {
    const view = game.view(realm.id);
    assert.equal(view.realm?.town, world.sites[claims[seat]].at);
    assert.equal(view.members.length, 6);
    assert.equal(view.realm?.towns[0].name, world.sites[claims[seat]].name);
  }
});

test("an army captures the twelfth objective and all twelve score and appear in realm views", () => {
  const { game, world, realms } = create();
  claimAll(game);
  game.action("0", { op: "start" });
  const lastRealm = realms.at(-1);
  assert.ok(lastRealm);
  const [archer] = lastRealm.people;
  archer.job = archer.trade = "Archer";
  const lastObjective = world.objectives[11];
  assert.equal(world.capital, lastObjective);
  game.action(lastRealm.id, {
    op: "dispatch", kind: "Army", job: "Archer", n: 1, at: lastObjective, food: 0, water: 0,
  });
  for (let tick = 0; tick < 90 && game.owners.get(lastObjective) !== lastRealm.id; tick++)
    game.tick();
  assert.equal(game.owners.get(lastObjective), lastRealm.id);
  const expected = realms.map(() => 0);
  for (const [index, at] of world.objectives.entries()) {
    const owner = index % realms.length;
    game.owners.set(at, realms[owner].id);
    expected[owner]++;
  }
  const prior = realms.map((realm) => realm.score);
  const boundary = (Math.floor(game.time / SEASON) + 1) * SEASON;
  while (game.time < boundary) game.tick();
  for (const [index, realm] of realms.entries()) {
    const view = game.view(realm.id);
    assert.equal(view.realm?.score, prior[index] + expected[index]);
    const control = new Map(view.realm?.control);
    assert.ok(world.objectives.every((at, index) => control.get(at) === realms[index % realms.length].id));
  }
});

function recordMinimap(t: TestContext) {
  const markers: { color: string; x: number; z: number }[] = [];
  let x = 0, z = 0;
  const noop = () => {};
  const ctx = {
    fillStyle: "", drawImage: noop, save: noop, rotate: noop, restore: noop, strokeRect: noop,
    translate(nextX: number, nextZ: number) { x = nextX; z = nextZ; },
    fillRect() { markers.push({ color: this.fillStyle, x, z }); },
  };
  const canvas = {
    width: 180, height: 180, style: {}, addEventListener: noop, getContext: () => ctx,
  };
  const previous = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true, value: { createElement: () => ({ getContext: () => ({ fillRect: noop, createImageData: (w: number, h: number) => ({ data: new Uint8ClampedArray(w * h * 4) }), putImageData: noop }) }) },
  });
  t.after(() => {
    if (previous) Object.defineProperty(globalThis, "document", previous);
    else Reflect.deleteProperty(globalThis, "document");
  });
  return { canvas, map: new Minimap(canvas as unknown as HTMLCanvasElement, noop), markers };
}

test("the minimap paints only explored objective markers at rectangular map coordinates", (t) => {
  const { game, world } = create();
  claimAll(game);
  game.action("0", { op: "start" });
  const { canvas, map, markers } = recordMinimap(t);
  const explored = new Explored(world.width, world.height);
  explored.mark([[world.objectives[0], 0]]);
  map.draw(world, game.view("0"), [], explored);
  assert.equal(canvas.width, 144);
  assert.equal(canvas.height, 180);
  assert.deepEqual(markers.filter(({ color }) => color === "#ebce82"), world.objectives.filter((at) => explored.has(at)).map((at) => {
    const { x, z } = xy(at);
    return { color: "#ebce82", x: x * (canvas.width / world.width), z: z * (canvas.height / world.height) };
  }));
});

test("an authored Conquest map can omit objectives and a capital", (t) => {
  const def = {
    ...manySitesFixture,
    recipe: parseRecipe({ ...manySitesFixture.recipe, objectives: [] }),
  };
  const { world } = rasterizeRecipe(def, { seed });
  assert.deepEqual(world.objectives, []);
  assert.equal(world.capital, -1);
  const game = new Game({ template: def.id, mode: "Conquest", solo: true }, () => 0.5,
    { world, fingerprint: "" });
  const realm = game.add("0", "Lord");
  game.action("0", { op: "claim", site: 13 });
  game.action("0", { op: "start" });
  for (let i = 0; i < SEASON; i++) game.tick();
  assert.equal(realm.score, 0);
  assert.equal(game.capitalOwner, "");
  const { map, markers } = recordMinimap(t);
  map.draw(world, game.view(realm.id), []);
  assert.ok(!markers.some(({ color }) => color === "#ebce82"));
});
