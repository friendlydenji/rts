import * as T from "three";
import type { Landscape } from "./landscape";
import { cropGeometry, seedbedMaterial } from "./vegetation";
import {
  box,
  colors,
  cone,
  figure as figureModel,
  flagParts,
  paint,
  sphere,
  trunk,
} from "./shapes";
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
    const ground = (x: number, z: number) =>
      this.landscape.point(origin.x + x, origin.z + z);
    const feature = (
      x: number,
      z: number,
      color: string,
      width: number,
      height: number,
      depth: number,
      geo: T.BufferGeometry = box,
    ) => {
      const p = ground(x, z);
      return this.shape(
        parent,
        geo,
        color,
        p.x,
        p.y + height / 2,
        p.z,
        width,
        height,
        depth,
      );
    };
    for (let i = -7; i <= 7; i++) {
      feature(0, i, "#a69b7b", 0.86, 0.04, 1.05);
      if (i !== 0) feature(i, 0, "#ac9e7b", 1.05, 0.04, 0.8);
    }
    const homes = Math.min(24, 8 + Math.floor(population / 12));
    for (let i = 0; i < homes; i++) {
      const x = -2 - (i % 4) * 1.35,
        z = -5.6 + Math.floor(i / 4) * 2.28;
      const p = ground(x, z);
      this.hut(parent, p, i % 3 === 0 ? "#774334" : "#ad664c", "House");
    }
    for (const x of [2.2, 4, 5.8])
      for (const z of [-4, -2.3]) {
        this.field(origin.x + x, origin.z + z, 2, false, 1.35, 1.14);
      }
    if (!walls) return;
    const rock = "#c1b5a0",
      cap = "#80786b";
    for (let i = -7; i <= 7; i++) {
      for (const x of [-7.5, 7.5]) {
        feature(x, i, rock, 0.53, 1.15, 1.13);
        feature(x, i, cap, 0.68, 0.18, 1.09).position.y += 1.1;
      }
      for (const z of [-7.5, 7.5])
        if (i !== 0) {
          feature(i, z, rock, 1.13, 1.15, 0.53);
          feature(i, z, cap, 1.09, 0.18, 0.68).position.y += 1.1;
        }
    }
    for (const x of [-7.5, 7.5])
      for (const z of [-7.5, 7.5]) {
        const tower = feature(x, z, rock, 0.7, 1.35, 0.7, trunk);
        feature(x, z, cap, 0.8, 0.48, 0.8, cone).position.y =
          tower.position.y + 1;
      }
    for (const z of [-7.5, 7.5]) {
      for (const x of [-0.85, 0.85]) feature(x, z, rock, 0.76, 1.7, 0.83);
      feature(0, z, cap, 2, 0.38, 0.78).position.y += 1.42;
    }
  }

  hut(parent: T.Object3D, pos: T.Vector3, c: string, kind: string) {
    const { x, y, z } = pos,
      tower = ["Capital", "Watchtower", "Gate"].includes(kind);
    this.shape(
      parent,
      box,
      tower ? "#b3a88d" : "#ddc49b",
      x,
      y + 0.25,
      z,
      0.6,
      tower ? 0.83 : 0.54,
      0.57,
    );
    this.shape(
      parent,
      cone,
      c,
      x,
      y + (tower ? 0.91 : 0.65),
      z,
      0.57,
      0.49,
      0.54,
    ).rotation.y = Math.PI / 4;
    this.shape(
      parent,
      box,
      "#574f40",
      x,
      y + 0.16,
      z + 0.296,
      0.16,
      0.32,
      0.05,
    );
    if (tower) this.flag(parent, pos, c, 0.43);
  }

  flag(parent: T.Object3D, pos: T.Vector3, c: string, off = 0) {
    for (const p of flagParts(c, off))
      this.shape(
        parent,
        p.geo,
        p.c,
        pos.x + p.x,
        pos.y + p.y,
        pos.z + p.z,
        p.sx,
        p.sy,
        p.sz,
      );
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
    for (const p of figureModel(c, scale))
      this.shape(g, p.geo, p.c, p.x, p.y, p.z, p.sx, p.sy, p.sz).rotation.z =
        p.rz ?? 0;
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
          for (const tile of v.cells ?? []) {
            const p = pos(tile),
              h = v.progress === 1 ? 1.15 : 0.22;
            this.shape(
              parent,
              box,
              "#aaa092",
              p.x,
              p.y + h / 2,
              p.z,
              1.28,
              h,
              1.28,
            );
          }
          continue;
        }
        const pp = pos(v.at);
        if (v.progress < 1) pp.y -= 0.34;
        if (
          v.progress === 1 &&
          ["Workshop", "Smithy", "Barracks", "Stable", "Granary"].includes(
            v.kind,
          )
        ) {
          this.shape(
            parent,
            box,
            "#cdb69a",
            pp.x,
            pp.y + 0.24,
            pp.z,
            1.03,
            0.49,
            0.72,
          );
          const roof = this.shape(
            parent,
            cone,
            v.kind === "Barracks" ? "#536363" : "#8f4f36",
            pp.x,
            pp.y + 0.68,
            pp.z,
            0.8,
            0.47,
            0.6,
          );
          roof.rotation.y = Math.PI / 4;
          if (v.kind === "Workshop" || v.kind === "Smithy")
            this.shape(
              parent,
              box,
              "#74665c",
              pp.x + 0.31,
              pp.y + 0.64,
              pp.z,
              0.19,
              1.25,
              0.2,
            );
          continue;
        }
        this.hut(
          parent,
          pp,
          v.progress < 1
            ? "#947f5d"
            : v.kind === "Boatyard"
              ? "#548185"
              : "#a25942",
          v.kind,
        );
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
