import { makeWorld } from "./generate";
import { SIZE, Tiles, type World } from "./model";

export interface MapSpec {
  seed: number;
  template: string;
  mapSize: number;
}
export const mapKey = (spec: MapSpec) =>
  JSON.stringify([spec.seed, spec.template, spec.mapSize]);
export interface PackedMap {
  metadata: Omit<World, "tiles">;
  data: ArrayBuffer;
  fingerprint: string;
}
// Three binary64 values and one terrain tag per playable cell. Padding is implicit.
const stride = 25;
export function generateMap(spec: MapSpec): PackedMap {
  const { tiles, ...metadata } = makeWorld(
    spec.seed,
    spec.template,
    spec.mapSize,
  );
  const data = new ArrayBuffer(metadata.size ** 2 * stride);
  const view = new DataView(data);
  let offset = 0;
  for (let z = 0; z < metadata.size; z++)
    for (let x = 0; x < metadata.size; x++) {
      const at = z * SIZE + x;
      view.setUint8(offset, tiles.kind[at]);
      view.setFloat64(offset + 1, tiles.elevation[at], true);
      view.setFloat64(offset + 9, tiles.fertility[at], true);
      view.setFloat64(offset + 17, tiles.depth[at], true);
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
  const tiles = new Tiles(metadata.size * SIZE);
  const view = new DataView(data);
  let offset = 0;
  for (let z = 0; z < metadata.size; z++)
    for (let x = 0; x < metadata.size; x++) {
      const at = z * SIZE + x;
      tiles.kind[at] = view.getUint8(offset);
      tiles.elevation[at] = view.getFloat64(offset + 1, true);
      tiles.fertility[at] = view.getFloat64(offset + 9, true);
      tiles.depth[at] = view.getFloat64(offset + 17, true);
      offset += stride;
    }
  return { world: { ...metadata, tiles }, fingerprint };
}
export type LoadedMap = Awaited<ReturnType<typeof unpackMap>>;
