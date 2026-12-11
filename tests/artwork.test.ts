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
