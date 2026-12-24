import assert from "node:assert/strict";
import test from "node:test";
import { Game } from "../src/sim";
import { Session } from "../web/core/session";
import { RecordingPort } from "../web/render/recording";

test("session derives the scene and routes pointer input and motion through the port", () => {
  const game = new Game({ solo: true, seed: 76392 });
  game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  const snapshot = game.view("A");
  const realm = snapshot.realm!;
  const ground = realm.town, next = ground + 24;
  game.action("A", { op: "dispatch", kind: "Civilians", job: "all", n: 1, food: 0, water: 0, at: next });
  game.parties[0].at = next - 1;
  const party = game.view("A").realm!.parties[0];
  const fixture = { ...snapshot, realm: { ...realm, parties: [party] } };
  const port = new RecordingPort();
  const session = new Session(port, 0);
  session.update(game.world, fixture, ground);
  assert.ok(port.calls.some(([name, scene]) => name === "apply" && scene.selection.ground === ground));
  assert.ok(port.calls.some(([name, poses]) => name === "setPoses" && poses[0]?.id === party.id));

  const pointer = { x: 12, y: 18 };
  port.pickResult = { units: [{ id: party.id }], towns: [ground], ground };
  let shift = false;
  session.onPrimary = (_at, id, toggle) => {
    shift = toggle;
    if (id) session.select([id]);
  };
  port.emit({ kind: "primary", point: pointer, shift: true });
  assert.equal(shift, true);
  assert.ok(port.calls.some(([name, selection]) =>
    name === "setSelection" && selection.targets?.[0]?.id === party.id,
  ));

  let hovered: number | undefined;
  session.onHover = (at) => { hovered = at; };
  port.emit({ kind: "hover", point: pointer });
  assert.equal(hovered, undefined);
  session.setPlacing(true);
  port.emit({ kind: "hover", point: pointer });
  assert.equal(hovered, ground);
  const preview = { building: "Walls", at: next, cells: [next], allowed: true } as const;
  session.showPreview(preview);
  session.update(game.world, { ...fixture, time: 1, realm: {
    ...fixture.realm, parties: [{ ...party, at: next, path: [] }],
  } });
  port.emit({ kind: "frame", now: 100 });
  assert.ok(port.calls.some(([name, poses, moved]) =>
    name === "setPoses" && moved && poses[0]?.id === party.id && poses[0].moving,
  ));
  assert.ok(port.calls.some(([name, scene]) => name === "apply" && scene.preview === preview));
  assert.equal(port.calls.filter(([name]) => name === "setMap").length, 1);
  session.dispose();
  const count = port.calls.length;
  port.emit({ kind: "primary", point: pointer, shift: true });
  assert.equal(port.calls.length, count);
});

test("weather fog follows the observed region and expires from the same simulation clock", async () => {
  const { climate, xy, makeWorld } = await import("../src/world");
  const world = makeWorld(76392, "akitsu");
  const game = new Game({ solo: true, seed: 76392 }, () => .9, { world, fingerprint: "" });
  game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  const at = world.sites[0].at, { x, z } = xy(at);
  const time = Array.from({ length: 10000 }, (_, i) => i).find(t => climate(world, at, t) === "Fog")!;
  const clear = Array.from({ length: 1000 }, (_, i) => time + i).find(t => climate(world, at, t) !== "Fog")!;
  assert.ok(time > 0 && clear > time);
  const port = new RecordingPort();
  const session = new Session(port, 0);
  const target = { x: x - (world.width - 1) / 2, y: 0, z: z - (world.height - 1) / 2 };
  const camera = { target, position: { ...target, y: 20 } };
  port.setCamera(camera);
  session.update(world, { ...game.view("A"), time });
  assert.deepEqual(port.calls.filter(([name]) => name === "setWeatherFog").at(-1), ["setWeatherFog", true]);
  const elsewhere = world.sites.find(site => climate(world, site.at, time) !== "Fog");
  assert.ok(elsewhere);
  const other = xy(elsewhere.at);
  const otherTarget = { x: other.x - (world.width - 1) / 2, y: 0, z: other.z - (world.height - 1) / 2 };
  port.emit({ kind: "camera", state: { target: otherTarget, position: { ...otherTarget, y: 20 } } });
  assert.deepEqual(port.calls.filter(([name]) => name === "setWeatherFog").at(-1), ["setWeatherFog", false]);
  port.emit({ kind: "camera", state: camera });
  assert.deepEqual(port.calls.filter(([name]) => name === "setWeatherFog").at(-1), ["setWeatherFog", true]);
  session.update(world, { ...game.view("A"), time: clear });
  assert.deepEqual(port.calls.filter(([name]) => name === "setWeatherFog").at(-1), ["setWeatherFog", false]);
  session.dispose();
});

test("the session passes forest changes to the renderer once, and only when they change", async () => {
  const { makeWorld } = await import("../src/world");
  const world = makeWorld(76392, "akitsu");
  const game = new Game({ solo: true, seed: 76392 }, () => .9, { world, fingerprint: "" });
  game.add("A", "Alder");
  game.action("A", { op: "claim", site: 0 });
  game.action("A", { op: "start" });
  const port = new RecordingPort(), session = new Session(port, 0);
  const forest = () => port.calls.filter(([name]) => name === "setForest");
  const base = game.view("A");
  session.update(world, base);
  assert.deepEqual(forest().at(-1), ["setForest", base.realm!.forest], "the cleared build area is passed on first");
  const count = forest().length;
  session.update(world, base);
  assert.equal(forest().length, count, "nothing changed, nothing sent");
  const cut = { ...base, realm: { ...base.realm!, forest: [...base.realm!.forest, [world.sites[0].at + 300, 0.5]] as [number, number][] } };
  session.update(world, cut);
  assert.deepEqual(forest().at(-1), ["setForest", [...base.realm!.forest, [world.sites[0].at + 300, 0.5]]]);
  session.update(world, cut);
  assert.equal(forest().length, count + 1);
  session.dispose();
});
