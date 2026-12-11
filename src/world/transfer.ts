import { mapDef } from "../mapdefs";
import { makeWorld } from "./generate";
import { STRIDE, Tiles, type World } from "./model";

export interface MapSpec {
  seed: number;
  template: string;
  mapSize: number;
}
export function mapDimensions(spec: MapSpec) {
  const def = mapDef(spec.template);
  return def.kind === "recipe" ? def.size : { width: spec.mapSize, height: spec.mapSize };
}
export const mapKey = (spec: MapSpec) =>
  JSON.stringify([spec.seed, spec.template, spec.mapSize]);
export interface PackedMap {
  metadata: Omit<World, "tiles">;
  data: ArrayBuffer;
  fingerprint: string;
}
// One format byte, then per playable cell one terrain tag and three binary32
// values (elevation, fertility, depth). Padding cells are implicit.
export const PACK_FORMAT = 2;
const stride = 13;
export const packedLength = (width: number, height: number) =>
  1 + width * height * stride;
export function generateMap(spec: MapSpec): PackedMap {
  return packWorld(makeWorld(spec.seed, spec.template, spec.mapSize));
}
export function packWorld(world: World): PackedMap {
  const { tiles, ...metadata } = world;
  const data = new ArrayBuffer(packedLength(metadata.width, metadata.height));
  const view = new DataView(data);
  view.setUint8(0, PACK_FORMAT);
  let offset = 1;
  for (let z = 0; z < metadata.height; z++)
    for (let x = 0; x < metadata.width; x++) {
      const at = z * STRIDE + x;
      view.setUint8(offset, tiles.kind[at]);
      view.setFloat32(offset + 1, tiles.elevation[at], true);
      view.setFloat32(offset + 5, tiles.fertility[at], true);
      view.setFloat32(offset + 9, tiles.depth[at], true);
      offset += stride;
    }
  return { metadata, data, fingerprint: terrainHash(metadata, data) };
}
export function terrainHash(
  metadata: PackedMap["metadata"],
  data: ArrayBuffer,
) {
  let hash = 2166136261;
  for (const byte of new Uint8Array(data))
    hash = Math.imul(hash ^ byte, 16777619);
  for (const byte of new TextEncoder().encode(JSON.stringify(metadata)))
    hash = Math.imul(hash ^ byte, 16777619);
  return (hash >>> 0).toString(16).padStart(8, "0");
}
export async function unpackMap({ metadata, data, fingerprint }: PackedMap) {
  if (
    data.byteLength !== packedLength(metadata.width, metadata.height) ||
    new DataView(data).getUint8(0) !== PACK_FORMAT
  )
    throw new Error("Unsupported terrain format.");
  const tiles = new Tiles(metadata.height * STRIDE);
  const view = new DataView(data);
  let offset = 1;
  for (let z = 0; z < metadata.height; z++)
    for (let x = 0; x < metadata.width; x++) {
      const at = z * STRIDE + x;
      tiles.kind[at] = view.getUint8(offset);
      tiles.elevation[at] = view.getFloat32(offset + 1, true);
      tiles.fertility[at] = view.getFloat32(offset + 5, true);
      tiles.depth[at] = view.getFloat32(offset + 9, true);
      offset += stride;
    }
  return { world: { ...metadata, tiles }, fingerprint };
}
export type LoadedMap = Awaited<ReturnType<typeof unpackMap>>;
