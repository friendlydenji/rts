import * as T from "three";
import { geometryFor, partMatrix } from "./shapes";
import type { Part, ShapeKind } from "../../core/looks";

export type UnitSpec = {
  key: string;
  /** Where the unit stands. */
  at: T.Vector3;
  /** The model. The same array means the same look. */
  parts: readonly Part[];
};

type Slot = { mesh: T.InstancedMesh; index: number; local: T.Matrix4 };
type Entry = { parts: readonly Part[]; at: T.Vector3; slots: Slot[] };

const colorCache = new Map<string, T.Color>();
const colorOf = (c: string) => {
  let color = colorCache.get(c);
  if (!color) colorCache.set(c, (color = new T.Color(c)));
  return color;
};

/**
 * Draws people that stand or walk in the open, a few hundred at most, apart from
 * the town pieces so that a worker changing tile does not rebuild the town. Each
 * model part is one instance of a shared geometry, so the layer costs a draw call
 * per geometry. A snapshot only moves instances; they are rebuilt when units
 * appear, go away or change look. Formations are not drawn here: they glide.
 */
export class UnitLayer {
  readonly group = new T.Group();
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
  /** Applies a snapshot. Returns true when anything that is drawn changed. */
  sync(specs: readonly UnitSpec[]) {
    let rebuild = specs.length !== this.entries.size,
      changed = rebuild;
    const seen = new Set<string>();
    for (const spec of specs) {
      seen.add(spec.key);
      const entry = this.entries.get(spec.key);
      if (!entry || entry.parts !== spec.parts) {
        this.entries.set(spec.key, {
          parts: spec.parts,
          at: spec.at.clone(),
          slots: [],
        });
        rebuild = changed = true;
      } else if (!entry.at.equals(spec.at)) {
        entry.at.copy(spec.at);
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
  clear() {
    this.entries.clear();
    this.build();
  }
  private build() {
    this.builds++;
    for (const mesh of this.meshes) mesh.dispose();
    this.group.clear();
    this.meshes = [];
    const counts = new Map<ShapeKind, number>();
    for (const { parts } of this.entries.values())
      for (const p of parts) counts.set(p.shape, (counts.get(p.shape) ?? 0) + 1);
    const meshes = new Map<ShapeKind, T.InstancedMesh>();
    for (const [shape, count] of counts) {
      const mesh = new T.InstancedMesh(geometryFor(shape), this.material, count);
      mesh.castShadow = true;
      meshes.set(shape, mesh);
      this.meshes.push(mesh);
      this.group.add(mesh);
    }
    const next = new Map<ShapeKind, number>();
    for (const entry of this.entries.values())
      entry.slots = entry.parts.map((p) => {
        const index = next.get(p.shape) ?? 0,
          mesh = meshes.get(p.shape)!;
        next.set(p.shape, index + 1);
        mesh.setColorAt(index, colorOf(p.c));
        return { mesh, index, local: partMatrix(p) };
      });
    this.place();
  }
  private place() {
    const m = this.scratch.elements;
    for (const { at, slots } of this.entries.values())
      for (const slot of slots) {
        this.scratch.copy(slot.local);
        m[12] += at.x;
        m[13] += at.y;
        m[14] += at.z;
        slot.mesh.setMatrixAt(slot.index, this.scratch);
      }
    for (const mesh of this.meshes) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }
}
