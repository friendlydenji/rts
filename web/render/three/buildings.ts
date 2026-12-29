import * as T from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

/** Load the geometry of every building in a file of static models, by name. */
export async function loadBuildingModels(url: string) {
  const gltf = await new GLTFLoader().loadAsync(url);
  const models = new Map<string, T.BufferGeometry>();
  gltf.scene.traverse((node) => {
    if (node instanceof T.Mesh) models.set(node.name, node.geometry);
  });
  return models;
}

type Placed = { matrix: T.Matrix4; shade: number };

/**
 * Draws buildings as instances of shared models. Each model keeps its colours as
 * vertex colours, so one material serves them all and each kind is one draw call.
 */
export class BuildingModels {
  readonly material = new T.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.92 });
  private geometries = new Map<string, T.BufferGeometry>();
  private queued = new Map<string, Placed[]>();
  private scratch = {
    position: new T.Vector3(),
    quaternion: new T.Quaternion(),
    scale: new T.Vector3(1, 1, 1),
    up: new T.Vector3(0, 1, 0),
  };

  get ready() {
    return this.geometries.size > 0;
  }

  /** Use these models from now on. An empty map goes back to the primitive shapes. */
  use(models: ReadonlyMap<string, T.BufferGeometry>) {
    this.geometries = new Map(models);
    this.queued.clear();
  }

  has(name: string) {
    return this.geometries.has(name);
  }

  /** Queue one building. False when there is no such model, so the caller can draw something else. */
  place(name: string, at: T.Vector3, yaw = 0, shade = 1, size = 1) {
    if (!this.geometries.has(name)) return false;
    const { position, quaternion, scale, up } = this.scratch,
      matrix = new T.Matrix4().compose(position.copy(at), quaternion.setFromAxisAngle(up, yaw), scale.setScalar(size));
    const list = this.queued.get(name) ?? [];
    list.push({ matrix, shade });
    this.queued.set(name, list);
    return true;
  }

  /** Turn the queued buildings into instanced meshes under `parent`. */
  flush(parent: T.Object3D) {
    const color = new T.Color();
    for (const [name, list] of this.queued) {
      const mesh = new T.InstancedMesh(this.geometries.get(name)!, this.material, list.length);
      list.forEach(({ matrix, shade }, i) => {
        mesh.setMatrixAt(i, matrix);
        mesh.setColorAt(i, color.setScalar(shade));
      });
      mesh.castShadow = true;
      parent.add(mesh);
    }
    this.queued.clear();
  }
}
