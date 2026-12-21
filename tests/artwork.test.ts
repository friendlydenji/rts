import assert from "node:assert/strict";
import { test } from "node:test";
import * as T from "three";
import { layout } from "../web/core/formation";
import type { StandingPerson } from "../web/render/port";
import { makeActor, type ActorModel } from "../web/render/three/actors";
import { Artwork, visualVariant } from "../web/render/three/artwork";
import { bakePoses, type BakedPoses } from "../web/render/three/baked-poses";
import { VillagerLayer } from "../web/render/three/villagers";

const idle = new T.AnimationClip("Unarmed_Idle", 1, []);
const walk = new T.AnimationClip("Walking_A", 1, []);
const model = () => {
  const scene = new T.Group();
  scene.add(new T.Mesh(new T.BoxGeometry(), new T.MeshStandardMaterial()));
  return { scene, clips: new Map([[idle.name, idle], [walk.name, walk]]) };
};

test("switching artwork isolates assets and drops stale responses", async (t) => {
  const pending = new Map<string, (model: ActorModel) => void>();
  t.mock.method(console, "warn", () => {});
  const artwork = new Artwork((file) => {
    if (file === "/models/Rogue.glb") return Promise.reject(new Error("Missing model"));
    return new Promise((resolve) => pending.set(file, resolve));
  });
  const basin = artwork.select("fixture-basin");
  const first = new Map(pending);
  const late = first.get("/models/Barbarian.glb")!;
  const grounds = artwork.select("fixture-grounds");
  for (const file of ["Knight", "Rogue_Hooded", "Mage"]) pending.get(`/models/${file}.glb`)!(model());
  assert.equal(await grounds, true);
  const expired = model();
  let disposed = false;
  (expired.scene.children[0] as T.Mesh).geometry.addEventListener("dispose", () => { disposed = true; });
  late(expired);
  assert.equal(artwork.id, "fixture-grounds");
  assert.deepEqual(artwork.villagers.map(({ file }) => file), ["/models/Mage.glb"]);
  const incomplete = new Artwork(async (file) => {
    if (file === "/models/Rogue.glb") throw new Error("Missing model");
    return model();
  });
  await incomplete.select("fixture-basin");
  assert.equal(incomplete.actor("villager", 1), undefined);
  assert.deepEqual(incomplete.villagers.map(({ file, model }) => [file, Boolean(model)]), [
    ["/models/Barbarian.glb", true], ["/models/Rogue.glb", false],
  ]);
  for (const file of ["Knight", "Rogue_Hooded"]) first.get(`/models/${file}.glb`)!(model());
  assert.equal(await basin, false);
  assert.equal(disposed, true);
  assert.deepEqual(artwork.villagers.map(({ file }) => file), ["/models/Mage.glb"]);
});

test("missing clips fall back per role or pose", () => {
  const asset = model();
  assert.equal(makeActor(asset, { gear: [], clips: { idle: idle.name, walk: walk.name }, seated: true }), undefined);
  const baked = bakePoses(asset, []);
  assert.deepEqual([...baked.keys()], ["stand", "stepA", "stepB"]);
  const layer = new VillagerLayer((x, z) => new T.Vector3(x, 0, z));
  layer.use([baked, undefined]);
  const worker = { id: "slot:0:1", at: 0, offsetX: 0, scale: 1, color: "white", stance: "work" } as const;
  const unavailable = { ...worker, id: "B", stance: "stand" } as const;
  assert.equal(visualVariant(unavailable.id, 2), 1);
  assert.deepEqual(layer.sync([worker, unavailable]).fallback, [worker, unavailable]);
  layer.use([]);
});

test("identified civilians glide while tile workers stay at their positions", () => {
  const variants = Array.from({ length: 2 }, () => {
    const parts = [{ geometry: new T.BoxGeometry(), material: new T.MeshStandardMaterial() }];
    return new Map([["stand", parts], ["work", parts]]) satisfies BakedPoses;
  });
  const layer = new VillagerLayer((x, z) => new T.Vector3(x, 0, z));
  layer.use(variants);
  const civilian: StandingPerson = { id: "civil:A", at: 0, offsetX: 0, color: "white", scale: 1, stance: "stand" };
  const worker: StandingPerson = { ...civilian, id: "slot:0:0", stance: "work" };
  layer.sync([civilian], 0);
  assert.equal((layer.group.children[0] as T.InstancedMesh).geometry,
    variants[visualVariant(civilian.id, 2)].get("stand")![0].geometry);
  layer.sync([{ ...worker, at: 4 }, { ...civilian, at: 3 }], 1);
  assert.equal(layer.position(worker.id)?.x, 4);
  assert.equal(layer.position(civilian.id)?.x, 0);
  layer.step(0.5, false);
  assert.ok(layer.position(civilian.id)!.x > 0 && layer.position(civilian.id)!.x < 3);
  assert.equal(layer.position(worker.id)?.x, 4);
  layer.sync([{ ...civilian, at: 5 }], 20);
  assert.equal(layer.position(civilian.id)?.x, 5);
  assert.equal(layer.position(worker.id), undefined);
  layer.use([]);
});

test("styled civilian expeditions use the civilian role and cap the figures", () => {
  const civilians = { kind: "Civilians", types: [], people: 120 };
  assert.deepEqual(layout(civilians), []);
  const styled = layout(civilians, true);
  assert.equal(styled.length, 10);
  assert.ok(styled.every(({ role }) => role === "villager"));
  assert.equal(layout({ ...civilians, people: 7 }, true).length, 3);
});

test("a nearby worker keeps playing the work clip, then returns to the shared distant pose", () => {
  const asset = model();
  const work = new T.AnimationClip("PickUp", 1, [new T.NumberKeyframeTrack(".rotation[x]", [0,.5,1], [0,.65,0])]);
  const template = { scene: asset.scene, clips: new Map([...asset.clips, [work.name, work]]) };
  const layer = new VillagerLayer((x,z) => new T.Vector3(x,0,z));
  const pose = bakePoses(template, []);
  layer.use([pose], () => makeActor(template, { gear: [], clips: {idle: idle.name, walk: walk.name}, workClip: work.name }));
  layer.sync([{ id: "worker", at: 0, offsetX: 0, scale: 1, color: "white", stance: "work" }]);
  const near = new T.Vector3(0,3,1);
  for (let i=0; i<8; i++) assert.ok(layer.step(.1, false, near));
  const actor = layer.group.children.find((node) => node instanceof T.Group)!;
  const angle = actor.rotation.x;
  layer.step(.1, false, near);
  assert.notEqual(actor.rotation.x, angle);
  layer.step(.1, false, new T.Vector3(0,200,0));
  assert.equal(actor.parent, null);
  assert.ok(layer.group.children.some((node) => node instanceof T.InstancedMesh && node.visible));
  layer.use([]);
});

test("the concealed animation changes the skeletal pose and restores normal movement", () => {
  const asset = model();
  const low = new T.AnimationClip("Stealth_Idle", 1, [new T.NumberKeyframeTrack(".position[y]", [0, 1], [-.4, -.4])]);
  const creep = new T.AnimationClip("Stealth_Walk", 1, [new T.NumberKeyframeTrack(".position[y]", [0, 1], [-.2, -.2])]);
  const normal = new T.AnimationClip("Idle", 1, [new T.NumberKeyframeTrack(".position[y]", [0, 1], [0, 0])]);
  const step = new T.AnimationClip("Walk", 1, [new T.NumberKeyframeTrack(".position[y]", [0, 1], [0, 0])]);
  const template = { scene: asset.scene, clips: new Map([low, creep, normal, step].map(clip => [clip.name, clip])) };
  const actor = makeActor(template, { gear: [], clips: {
    idle: "Idle", walk: "Walk", stealthIdle: "Stealth_Idle", stealthWalk: "Stealth_Walk",
  } })!;
  for (let i = 0; i < 5; i++) actor.update(.1, false, 0, false, true);
  assert.ok(actor.root.position.y < -.3);
  for (let i = 0; i < 5; i++) actor.update(.1, true, .5, false, true);
  assert.ok(Math.abs(actor.root.position.y + .2) < .01);
  for (let i = 0; i < 5; i++) actor.update(.1, false, 0);
  assert.ok(Math.abs(actor.root.position.y) < .01);
  actor.dispose();
});
