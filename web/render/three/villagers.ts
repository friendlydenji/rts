import * as T from "three";
import { xy } from "../../../src/world";
import { Glide } from "../../core/glide";
import type { StandingPerson } from "../port";
import { visualVariant } from "./artwork";
import type { BakedPart, BakedPoses, CivilianPose } from "./baked-poses";

import type { Actor } from "./actors";

type LiveFigure = (variant: number, person: StandingPerson) => Actor | undefined;
type Track = { person: StandingPerson; model: BakedPoses; glide: Glide; stride: number; actor?: Actor; position?: T.Vector3 };
type InstanceBatch = { mesh: T.InstancedMesh; capacity: number };

export class VillagerLayer {
  readonly group = new T.Group();
  private models: readonly (BakedPoses | undefined)[] = [];
  private entries = new Map<string, Track>();
  private batches = new Map<BakedPart, InstanceBatch>();
  private matrix = new T.Matrix4();
  private basis = new T.Quaternion();
  private up = new T.Vector3(0, 1, 0);
  private scale = new T.Vector3();
  private tint = new T.Color();
  private white = new T.Color(0xffffff);
  private time?: number;
  private shadows = true;
  private liveFigure?: LiveFigure;

  constructor(private readonly point: (x: number, z: number) => T.Vector3) {}
  get size() { return this.entries.size; }

  use(models: readonly (BakedPoses | undefined)[], liveFigure?: LiveFigure) {
    this.clear();
    for (const model of this.models)
      for (const parts of model?.values() ?? [])
        for (const { geometry } of parts) geometry.dispose();
    this.models = models;
    this.liveFigure = liveFigure;
  }

  clear() {
    for (const { mesh } of this.batches.values()) mesh.dispose();
    for (const track of this.entries.values()) track.actor?.dispose();
    this.group.clear();
    this.batches.clear();
    this.entries.clear();
    this.time = undefined;
  }

  setShadows(enabled: boolean) {
    this.shadows = enabled;
    for (const { mesh } of this.batches.values()) mesh.castShadow = enabled;
  }

  position(id: string) {
    const track = this.entries.get(id);
    return track ? this.positionOf(track) : undefined;
  }

  private positionOf(track: Track) {
    if (track.position) return track.position;
    const at = this.point(track.glide.x, track.glide.z);
    at.x += track.person.offsetX;
    return track.position = at;
  }

  sync(people: readonly StandingPerson[], time?: number) {
    if (!this.models.length) return { fallback: people, changed: false };
    const jump = time !== undefined && this.time !== undefined && Math.abs(time - this.time) > 3;
    this.time = time;
    const fallback: StandingPerson[] = [];
    const seen = new Set<string>();
    let changed = false;
    for (const person of people) {
      const stance = person.stance;
      const model = this.models[visualVariant(person.id, this.models.length)];
      if (!stance || !(model?.has(stance) || (stance === "build" && model?.has("work"))) || !model) {
        fallback.push(person);
        continue;
      }
      seen.add(person.id);
      const track = this.entries.get(person.id);
      if (!track) {
        this.entries.set(person.id, { person, model, glide: new Glide(xy(person.at)), stride: 0 });
        changed = true;
        continue;
      }
      const old = track.person;
      if (old.at !== person.at) {
        if (jump || stance !== "stand") track.glide.place(xy(person.at));
        else track.glide.push([xy(person.at)]);
      } else if (jump) track.glide.finish();
      if (old.at !== person.at || old.offsetX !== person.offsetX || jump) track.position = undefined;
      track.person = person;
      changed ||= jump || old.at !== person.at || old.stance !== stance ||
        old.offsetX !== person.offsetX || old.scale !== person.scale || old.color !== person.color;
    }
    for (const id of this.entries.keys())
      if (!seen.has(id)) {
        const actor = this.entries.get(id)?.actor;
        if (actor) { this.group.remove(actor.root); actor.dispose(); }
        this.entries.delete(id);
        changed = true;
      }
    if (changed) this.paint();
    return { fallback, changed };
  }

  step(dt: number, stale: boolean, camera?: T.Vector3) {
    let changed = false;
    let active = false;
    let available = 20;
    for (const track of this.entries.values()) {
      const glide = track.glide;
      if (this.liveFigure && camera) {
        const near = this.positionOf(track).distanceToSquared(camera) < 55 * 55;
        if (near && available > 0) {
          available--;
          if (!track.actor) {
            track.actor = this.liveFigure(visualVariant(track.person.id, this.models.length), track.person);
            if (track.actor) { this.group.add(track.actor.root); changed = true; }
          }
        } else if (track.actor) {
          this.group.remove(track.actor.root);
          track.actor.dispose();
          track.actor = undefined;
          changed = true;
        }
      }
      if (track.actor) {
        const actor = track.actor;
        actor.root.position.copy(this.positionOf(track));
        actor.root.scale.setScalar(track.person.scale * .5);
        actor.root.rotation.y = glide.yaw;
        active = actor.update(dt, glide.moving, .8, track.person.stance === "work" || track.person.stance === "build") || active;
      }
      if (!glide.moving && !track.stride) continue;
      const { x, z } = glide;
      if (stale) glide.finish();
      const moved = glide.step(dt);
      track.position = undefined;
      if (track.actor) track.actor.root.position.copy(this.positionOf(track));
      if (glide.moving) track.stride += Math.hypot(x - glide.x, z - glide.z);
      else track.stride = 0;
      changed ||= !track.actor && (moved || stale);
    }
    if (changed) this.paint();
    return changed || active;
  }

  private paint() {
    const visible = new Map<BakedPart, Track[]>();
    for (const track of this.entries.values()) {
      if (track.actor) continue;
      const stance = track.person.stance ?? "stand";
      const pose: CivilianPose = track.glide.moving
        ? (Math.floor(track.stride / 0.4) % 2 ? "stepB" : "stepA")
        : stance;
      for (const part of track.model.get(pose) ?? track.model.get(stance === "build" ? "work" : stance) ?? []) {
        const group = visible.get(part) ?? [];
        group.push(track);
        visible.set(part, group);
      }
    }
    for (const { mesh } of this.batches.values()) mesh.visible = false;
    for (const [part, tracks] of visible) {
      let batch = this.batches.get(part);
      if (!batch || batch.capacity < tracks.length) {
        if (batch) {
          this.group.remove(batch.mesh);
          batch.mesh.dispose();
        }
        const capacity = Math.max(tracks.length, (batch?.capacity ?? 0) * 2);
        const mesh = new T.InstancedMesh(part.geometry, part.material, capacity);
        mesh.castShadow = this.shadows;
        mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
        batch = { mesh, capacity };
        this.batches.set(part, batch);
        this.group.add(mesh);
      }
      const { mesh } = batch;
      mesh.visible = true;
      mesh.count = tracks.length;
      tracks.forEach((track, index) => {
        this.basis.setFromAxisAngle(this.up, track.glide.yaw);
        this.scale.setScalar(track.person.scale * 0.5);
        this.matrix.compose(this.positionOf(track), this.basis, this.scale);
        mesh.setMatrixAt(index, this.matrix);
        mesh.setColorAt(index, this.tint.set(track.person.color).lerp(this.white, 0.67));
      });
      mesh.computeBoundingSphere();
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}
