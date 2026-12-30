import * as T from "three";
import type { Landscape } from "./landscape";
import { cropGeometry, seedbedMaterial } from "./vegetation";
import { box as barGeometry, geometryFor, paint } from "./shapes";
import { BUILDING_MODELS, BUILDING_SCALE, CITY_HOME_SCALE, CITY_HOME_YAW, WALL_MODEL, WALL_SCALE, cityLook, constructionParts, districtParts, figure as figureModel, flagParts, hutParts, tentParts, type Part, wallTile, wallYaw } from "../../core/looks";
import { BuildingModels } from "./buildings";
import { xy } from "../../../src/world";
import type { ScenePiece } from "../port";

/** A little brightness difference between neighbouring copies of a model, fixed by where it stands. */
const shadeAt = (x: number, z: number) => {
  const noise = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return 0.9 + (noise - Math.floor(noise)) * 0.1;
};

/** Builds the static pieces of a town: houses, walls, fields and flags. */
export class Pieces {
  landscape!: Landscape;
  readonly cropMaterial = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  /** Real models for a map's buildings, once loaded. Empty means the primitive shapes are used. */
  readonly models = new BuildingModels();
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
        if (feature.home && this.models.place(BUILDING_MODELS.House, at, CITY_HOME_YAW, shadeAt(x, z), CITY_HOME_SCALE)) continue;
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
    if (kind === "Starting tent") {
      this.model(parent, pos, tentParts(color));
      return;
    }
    const name = BUILDING_MODELS[kind];
    if (name && this.models.place(name, pos, 0, shadeAt(pos.x, pos.z), BUILDING_SCALE)) return;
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
    this.models.flush(parent);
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
  populate(parent: T.Object3D, pieces: readonly ScenePiece[], pos: (at: number) => T.Vector3) {
    for (const piece of pieces) {
      switch (piece.kind) {
        case "flag":
          this.flag(parent, pos(piece.at), piece.color);
          break;
        case "tent":
          this.hut(parent, pos(piece.at), piece.color, "Starting tent");
          break;
        case "city":
          this.city(parent, piece.at, true, piece.fortified, piece.population);
          break;
        case "house":
          this.hut(parent, this.landscape.point(piece.at.x, piece.at.z), piece.color, "House");
          break;
        case "district":
          const progress = piece.progress ?? Number(piece.complete);
          if (piece.building === "Walls") {
            const built = Math.floor(piece.cells.length * progress);
            for (const [index, tile] of piece.cells.entries()) {
              const at = pos(tile),
                turn = wallYaw(xy(piece.cells[index - 1] ?? tile), xy(piece.cells[index + 1] ?? tile));
              if (index < built && this.models.place(WALL_MODEL, at, turn, shadeAt(at.x, at.z), WALL_SCALE)) continue;
              this.model(parent, at, [wallTile(index < built)]);
            }
          } else if (piece.complete) {
            const at = pos(piece.at), name = BUILDING_MODELS[piece.building];
            if (!(name && this.models.place(name, at, 0, shadeAt(at.x, at.z), BUILDING_SCALE)))
              this.model(parent, at, districtParts(piece.building, true));
          } else {
            const point = pos(piece.at);
            this.model(parent, point, constructionParts(piece.building, progress));
          }
          if (!piece.complete) {
            const point = pos(piece.at);
            const bar = new T.Group();
            bar.position.copy(point).add(new T.Vector3(0, 1.55, 0));
            const back = new T.Mesh(barGeometry, this.mat("#302720"));
            back.scale.set(1.36, .15, .12);
            const fill = new T.Mesh(barGeometry, this.mat("#efc373"));
            fill.scale.set(1.26 * progress, .095, .14);
            fill.position.x = -.63 * (1 - progress);
            bar.add(back, fill);
            parent.add(bar);
          }
          break;
        case "field": {
          const { x, z } = xy(piece.at);
          this.field(x, z, piece.stage, piece.rye);
          break;
        }
      }
    }
  }
}
