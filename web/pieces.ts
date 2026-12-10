import * as T from "three";
import type { Landscape } from "./landscape";
import { cropGeometry, seedbedMaterial } from "./vegetation";
import { geometryFor, paint } from "./shapes";
import { cityLook, colors, districtParts, figure as figureModel, flagParts, hutParts, type Part, wallTile } from "./core/looks";
import { xy, type World } from "../src/world";
import type { Snapshot } from "../src/sim";

/** Builds the static pieces of a town: houses, walls, fields and flags. */
export class Pieces {
  landscape!: Landscape;
  readonly cropMaterial = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  private materials = new Map<string, T.Material>();
  private crops = new Map<number, T.BufferGeometry>();
  private soil = seedbedMaterial();
  private bed = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  private fieldQueue: { key: number; matrix: T.Matrix4 }[] = [];
  constructor(private readonly batchMaterial: T.Material) {}
  mat(c: string) {
    let m = this.materials.get(c);
    if (!m) {
      m = paint(c);
      this.materials.set(c, m);
    }
    return m;
  }

  shape(
    parent: T.Object3D,
    geo: T.BufferGeometry,
    c: string,
    x: number,
    y: number,
    z: number,
    sx: number,
    sy: number,
    sz: number,
  ) {
    const o = new T.Mesh(geo, this.mat(c));
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.castShadow = true;
    parent.add(o);
    return o;
  }

  city(
    parent: T.Object3D,
    home: number,
    housing: boolean,
    walls: boolean,
    population: number,
  ) {
    if (!housing) return;
    const origin = xy(home);
    for (const feature of cityLook(population, walls)) {
      const x = origin.x + feature.x, z = origin.z + feature.z;
      if (feature.kind === "field") {
        this.field(x, z, 2, false, 1.35, 1.14);
      } else {
        const at = this.landscape.point(x, z);
        this.model(parent, at, feature.parts, feature.raise);
      }
    }
  }

  model(parent: T.Object3D, at: T.Vector3, parts: readonly Part[], raise = 0) {
    for (const part of parts) {
      const mesh = this.shape(
        parent, geometryFor(part.shape), part.c,
        at.x + part.x, at.y + part.y, at.z + part.z,
        part.sx, part.sy, part.sz,
      );
      mesh.position.y += raise;
      mesh.rotation.set(part.rx ?? 0, part.ry ?? 0, part.rz ?? 0);
    }
  }

  hut(parent: T.Object3D, pos: T.Vector3, color: string, kind: string) {
    this.model(parent, pos, hutParts(color, kind));
  }

  flag(parent: T.Object3D, pos: T.Vector3, color: string, off = 0) {
    this.model(parent, pos, flagParts(color, off));
  }

  field(
    x: number,
    z: number,
    stage: number,
    rye: boolean,
    width = 1,
    depth = 1,
  ) {
    const key = stage + (rye ? 4 : 0);
    if (!this.crops.has(key)) this.crops.set(key, cropGeometry(stage, rye));
    const p = this.landscape.point(x, z);
    const east = this.landscape
      .point(x + width / 2, z)
      .sub(this.landscape.point(x - width / 2, z));
    const south = this.landscape
      .point(x, z + depth / 2)
      .sub(this.landscape.point(x, z - depth / 2));
    this.fieldQueue.push({
      key,
      matrix: new T.Matrix4()
        .makeBasis(east, new T.Vector3(0, 1, 0), south)
        .setPosition(p.x, p.y + 0.023, p.z),
    });
  }

  /** One draw call for all seedbeds and one per growth stage for the crops. */
  flush(parent: T.Object3D) {
    const queue = this.fieldQueue;
    this.fieldQueue = [];
    if (!queue.length) return;
    const beds = new T.InstancedMesh(this.bed, this.soil, queue.length);
    queue.forEach((f, i) => beds.setMatrixAt(i, f.matrix));
    parent.add(beds);
    for (const key of new Set(queue.map((f) => f.key))) {
      const same = queue.filter((f) => f.key === key),
        crop = new T.InstancedMesh(
          this.crops.get(key)!,
          this.cropMaterial,
          same.length,
        );
      same.forEach((f, i) => crop.setMatrixAt(i, f.matrix));
      parent.add(crop);
    }
  }

  batch(parent: T.Object3D) {
    const groups = new Map<
      T.BufferGeometry,
      T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>[]
    >();
    parent.updateMatrixWorld(true);
    parent.traverse((item) => {
      if (
        !(item instanceof T.Mesh) ||
        item.material === this.cropMaterial ||
        item.material === this.soil
      )
        return;
      const group = groups.get(item.geometry) ?? [];
      group.push(item);
      groups.set(item.geometry, group);
    });
    for (const [geometry, group] of groups) {
      if (group.length < 2) continue;
      const batch = new T.InstancedMesh(
        geometry,
        this.batchMaterial,
        group.length,
      );
      group.forEach((m, i) => {
        batch.setMatrixAt(i, m.matrixWorld);
        batch.setColorAt(i, m.material.color);
        m.removeFromParent();
      });
      batch.castShadow = true;
      parent.add(batch);
    }
  }

  /** A walker as plain meshes, for figures that are moved as a group. */
  figure(parent: T.Object3D, pos: T.Vector3, c: string, scale = 1) {
    const g = new T.Group();
    g.position.copy(pos);
    parent.add(g);
    this.model(g, new T.Vector3(), figureModel(c, scale));
  }
  /** Flags, houses, works and fields for the world and the player's view of it. */
  populate(
    parent: T.Object3D,
    w: World,
    s: Snapshot | undefined,
    pos: (at: number) => T.Vector3,
  ) {
    const r = s?.realm;
    w.sites.forEach((site, i) => {
      const player = s?.members.find((p) => p.site === i);
      if (!s?.active)
        this.flag(
          parent,
          pos(site.at),
          player ? colors[s!.members.indexOf(player)] : "#d4bc8a",
        );
    });
    for (const at of w.objectives) {
      if (at === w.capital) continue;
      const owner = r?.control.find(([p]) => p === at)?.[1];
      this.flag(
        parent,
        pos(at),
        owner ? colors[s!.members.findIndex((m) => m.id === owner)] : "#d4bc8a",
      );
    }
    if (r && s) {
      const color = colors[s.members.findIndex((m) => m.id === s.you)];
      for (const town of r.towns) {
        this.flag(parent, pos(town.at), color);
        if (town.housing !== undefined) {
          const legacy = town.works.some(
            (w) => w.kind === "Housing" && !w.cells,
          );
          if (legacy)
            this.city(
              parent,
              town.at,
              true,
              town.works.some(
                (w) =>
                  w.kind === "Walls" && w.end === undefined && w.progress === 1,
              ),
              town.population,
            );
          else {
            const center = xy(town.housing);
            for (
              let i = 0;
              i < Math.min(20, 4 + Math.floor(town.population / 10));
              i++
            )
              this.hut(
                parent,
                this.landscape.point(
                  center.x - 2.5 + (i % 4) * 1.65,
                  center.z - 3.3 + Math.floor(i / 4) * 1.65,
                ),
                i % 3 ? "#94614a" : "#704c3b",
                "House",
              );
          }
        }
      }
      for (const town of r.foreignTowns) {
        this.flag(
          parent,
          pos(town.at),
          colors[s.members.findIndex((m) => m.id === town.owner)],
        );
        if (town.housing !== undefined)
          this.city(parent, town.housing, true, town.walls, 60);
      }
      for (const v of [...r.towns.flatMap((t) => t.works), ...r.foreignWorks]) {
        if (v.kind === "Walls") {
          const parts = [wallTile(v.progress === 1)];
          for (const tile of v.cells ?? []) this.model(parent, pos(tile), parts);
          continue;
        }
        const point = pos(v.at);
        if (v.progress < 1) point.y -= 0.34;
        this.model(parent, point, districtParts(v.kind, v.progress === 1));
      }
      for (const f of r.towns.flatMap((t) => t.crops)) {
        this.field(
          xy(f.at).x,
          xy(f.at).z,
          Math.min(3, Math.floor(f.growth * 4)),
          f.kind === "rye",
        );
      }
    }
  }
}
