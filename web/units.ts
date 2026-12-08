import * as T from "three";
import { Track, glideDuration } from "./motion";
import { type Part, partMatrix } from "./shapes";

/** Farther than this in one step is a jump (a boarding, a new order), not a walk. */
const JUMP = 40;

export type UnitSpec = {
  key: string;
  /** Where the unit stands in this snapshot. */
  at: T.Vector3;
  /** The model. The same array means the same look. */
  parts: Part[];
  /** Move smoothly from the last spot instead of appearing at the new one. */
  glide?: boolean;
  /** Positions walked since the last snapshot, ending at `at`. */
  route?: T.Vector3[];
};

type Slot = { mesh: T.InstancedMesh; index: number; local: T.Matrix4 };
type Entry = {
  parts: Part[];
  slots: Slot[];
  position: T.Vector3;
  target: T.Vector3;
  track?: Track;
  started: number;
  duration: number;
  changed?: number;
};

const colorCache = new Map<string, T.Color>();
const colorOf = (c: string) => {
  let color = colorCache.get(c);
  if (!color) colorCache.set(c, (color = new T.Color(c)));
  return color;
};

/**
 * Draws the people and formations that move. Each model part is one instance of a
 * shared geometry, so the whole layer costs a draw call per geometry. A snapshot
 * only updates positions; instances are rebuilt when units appear or go away.
 */
export class UnitLayer {
  readonly group = new T.Group();
  /** Off where frames are slow: units then jump to the new spot. */
  glide = true;
  /** Counters for the render check. */
  builds = 0;
  changes = 0;
  private entries = new Map<string, Entry>();
  private meshes: T.InstancedMesh[] = [];
  private scratch = new T.Matrix4();
  constructor(private readonly material: T.Material) {}
  get size() {
    return this.entries.size;
  }
  current(key: string) {
    return this.entries.get(key)?.position;
  }
  /** Applies a snapshot. Returns true when anything that is drawn changed. */
  sync(specs: readonly UnitSpec[], now: number) {
    let rebuild = specs.length !== this.entries.size,
      changed = rebuild;
    const seen = new Set<string>();
    for (const spec of specs) {
      seen.add(spec.key);
      const entry = this.entries.get(spec.key);
      if (!entry || entry.parts !== spec.parts) {
        this.entries.set(spec.key, {
          parts: spec.parts,
          slots: [],
          position: spec.at.clone(),
          target: spec.at.clone(),
          started: now,
          duration: 0,
        });
        rebuild = changed = true;
      } else if (entry.target.distanceToSquared(spec.at) > 1e-10) {
        this.retarget(entry, spec, now);
        changed = true;
      }
    }
    for (const key of this.entries.keys())
      if (!seen.has(key)) {
        this.entries.delete(key);
        rebuild = changed = true;
      }
    if (changed) this.changes++;
    if (rebuild) this.build();
    else if (changed) this.place();
    return changed;
  }
  /** Advances moves in progress. Returns true when any unit changed place. */
  step(now: number) {
    let moved = false;
    for (const entry of this.entries.values()) {
      if (!entry.track) continue;
      const done = Math.min(1, (now - entry.started) / entry.duration);
      entry.track.at(done, entry.position);
      moved = true;
      if (done >= 1) entry.track = undefined;
    }
    if (moved) this.place();
    return moved;
  }
  /** Ends every move in progress at its target. Returns true if any was. */
  settle() {
    let moved = false;
    for (const entry of this.entries.values())
      if (entry.track) {
        entry.track = undefined;
        entry.position.copy(entry.target);
        moved = true;
      }
    if (moved) this.place();
    return moved;
  }
  clear() {
    this.entries.clear();
    this.build();
  }
  dispose() {
    this.clear();
  }
  private retarget(entry: Entry, spec: UnitSpec, now: number) {
    entry.target.copy(spec.at);
    entry.track = undefined;
    if (spec.glide && this.glide) {
      const points = [entry.position.clone()];
      if (spec.route) points.push(...spec.route.slice(1));
      if (points.length === 1 || !points[points.length - 1].equals(spec.at))
        points.push(spec.at.clone());
      const track = new Track(points);
      if (track.length <= JUMP) {
        entry.track = track;
        entry.started = now;
        entry.duration = glideDuration(entry.changed, now);
      }
    }
    if (!entry.track) entry.position.copy(spec.at);
    entry.changed = now;
  }
  private build() {
    this.builds++;
    for (const mesh of this.meshes) mesh.dispose();
    this.group.clear();
    this.meshes = [];
    const counts = new Map<T.BufferGeometry, number>();
    for (const { parts } of this.entries.values())
      for (const p of parts) counts.set(p.geo, (counts.get(p.geo) ?? 0) + 1);
    const meshes = new Map<T.BufferGeometry, T.InstancedMesh>();
    for (const [geo, count] of counts) {
      const mesh = new T.InstancedMesh(geo, this.material, count);
      mesh.castShadow = true;
      // Instances move after the bounds were first computed.
      mesh.frustumCulled = false;
      meshes.set(geo, mesh);
      this.meshes.push(mesh);
      this.group.add(mesh);
    }
    const next = new Map<T.BufferGeometry, number>();
    for (const entry of this.entries.values()) {
      entry.slots = entry.parts.map((p) => {
        const index = next.get(p.geo) ?? 0,
          mesh = meshes.get(p.geo)!;
        next.set(p.geo, index + 1);
        mesh.setColorAt(index, colorOf(p.c));
        return { mesh, index, local: partMatrix(p) };
      });
    }
    this.place();
  }
  private place() {
    const m = this.scratch.elements;
    for (const entry of this.entries.values()) {
      const p = entry.position;
      for (const slot of entry.slots) {
        this.scratch.copy(slot.local);
        m[12] += p.x;
        m[13] += p.y;
        m[14] += p.z;
        slot.mesh.setMatrixAt(slot.index, this.scratch);
      }
    }
    for (const mesh of this.meshes) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}
