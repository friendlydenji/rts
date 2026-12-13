import * as T from "three";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { hideEquipment, type ActorModel } from "./actors";

const poses = {
  stand: ["Unarmed_Idle", 0],
  work: ["PickUp", 0.35],
  build: ["Interact", 0.35],
  stepA: ["Walking_A", 0.25],
  stepB: ["Walking_A", 0.75],
} as const;

export type CivilianPose = keyof typeof poses;
export type BakedPart = { geometry: T.BufferGeometry; material: T.Material };
export type BakedPoses = ReadonlyMap<CivilianPose, readonly BakedPart[]>;

function bakeMesh(mesh: T.Mesh) {
  const source = mesh.geometry;
  const count = source.getAttribute("position").count;
  const vertices = new Float32Array(count * 3);
  const point = new T.Vector3();
  const uvs = new Float32Array(count * 2);
  const uv = source.getAttribute("uv");
  if (mesh instanceof T.SkinnedMesh) mesh.skeleton.update();
  for (let index = 0; index < count; index++) {
    mesh.getVertexPosition(index, point).applyMatrix4(mesh.matrixWorld).toArray(vertices, index * 3);
    if (uv) {
      uvs[index * 2] = uv.getX(index);
      uvs[index * 2 + 1] = uv.getY(index);
    }
  }

  const indexed = new T.BufferGeometry();
  indexed.setAttribute("position", new T.BufferAttribute(vertices, 3));
  indexed.setAttribute("uv", new T.BufferAttribute(uvs, 2));
  if (source.hasAttribute("color")) indexed.setAttribute("color", source.getAttribute("color").clone());
  indexed.setIndex(source.index?.clone() ?? null);
  indexed.computeVertexNormals();
  if (!source.index) return indexed;
  const flat = indexed.toNonIndexed();
  indexed.dispose();
  return flat;
}

function slice(geometry: T.BufferGeometry, start: number, count: number) {
  const part = new T.BufferGeometry();
  for (const name of Object.keys(geometry.attributes)) {
    const attribute = geometry.getAttribute(name);
    const values = new Float32Array(count * attribute.itemSize);
    for (let index = 0; index < count; index++)
      for (let axis = 0; axis < attribute.itemSize; axis++)
        values[index * attribute.itemSize + axis] = attribute.getComponent(index + start, axis);
    part.setAttribute(name, new T.BufferAttribute(values, attribute.itemSize));
  }
  return part;
}

function batches(root: T.Group): BakedPart[] {
  const byMaterial = new Map<T.Material, T.BufferGeometry[]>();
  const add = (material: T.Material, geometry: T.BufferGeometry) => {
    const parts = byMaterial.get(material) ?? [];
    parts.push(geometry);
    byMaterial.set(material, parts);
  };
  root.traverseVisible((node) => {
    if (!(node instanceof T.Mesh)) return;
    const geometry = bakeMesh(node);
    if (!Array.isArray(node.material)) {
      add(node.material, geometry);
      return;
    }
    for (const { start, count, materialIndex } of node.geometry.groups) {
      const material = node.material[materialIndex ?? 0];
      if (material) add(material, slice(geometry, start, count));
    }
    geometry.dispose();
  });

  const baked: BakedPart[] = [];
  for (const [material, parts] of byMaterial) {
    if (parts.length === 1) {
      baked.push({ material, geometry: parts[0] });
      continue;
    }
    const merged = mergeGeometries(parts);
    if (merged) {
      baked.push({ material, geometry: merged });
      for (const part of parts) part.dispose();
    } else {
      for (const geometry of parts) baked.push({ material, geometry });
    }
  }
  return baked;
}

export function bakePoses(model: ActorModel, gear: readonly string[]): BakedPoses {
  const root = clone(model.scene) as T.Group;
  hideEquipment(root, gear);
  const mixer = new T.AnimationMixer(root);
  const result = new Map<CivilianPose, BakedPart[]>();
  for (const pose of Object.keys(poses) as CivilianPose[]) {
    const [name, phase] = poses[pose];
    const clip = model.clips.get(name);
    if (!clip) continue;
    mixer.stopAllAction();
    mixer.clipAction(clip).reset().play();
    mixer.setTime(clip.duration * phase);
    root.updateMatrixWorld(true);
    const parts = batches(root);
    if (parts.length) result.set(pose, parts);
  }
  mixer.stopAllAction();
  mixer.uncacheRoot(root);
  return result;
}


export type SavedPoses = [CivilianPose, { geometry: object; material: string }[]][];

export function restorePoses(model: ActorModel, saved: SavedPoses): BakedPoses {
  const materials = new Map<string, T.Material>();
  model.scene.traverse(node => {
    if (!(node instanceof T.Mesh)) return;
    for (const material of Array.isArray(node.material) ? node.material : [node.material])
      materials.set(material.name, material);
  });
  const loader = new T.BufferGeometryLoader();
  return new Map(saved.map(([pose, parts]) => [pose, parts.map(part => {
    const material = materials.get(part.material);
    if (!material) throw new Error("Missing baked pose material " + part.material);
    return { geometry: loader.parse(part.geometry), material };
  })]));
}
