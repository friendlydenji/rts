import { makeWorld } from "./generate";
import { SIZE, type Terrain, type Tile, type World } from "./model";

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
const grounds: Terrain[] = [
  "meadow",
  "forest",
  "rock",
  "river",
  "bridge",
  "field",
  "beach",
];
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
      const tile = tiles[z * SIZE + x];
      view.setUint8(offset, grounds.indexOf(tile.ground));
      view.setFloat64(offset + 1, tile.elevation, true);
      view.setFloat64(offset + 9, tile.fertility, true);
      view.setFloat64(offset + 17, tile.depth, true);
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
  const tiles: Tile[] = new Array(metadata.size * SIZE);
  const view = new DataView(data);
  const padding: Tile = {
    ground: "river",
    elevation: 0,
    fertility: 0,
    depth: 1,
  };
  let offset = 0,
    slice = performance.now();
  for (let z = 0; z < metadata.size; z++) {
    for (let x = 0; x < SIZE; x++) {
      if (x >= metadata.size) {
        tiles[z * SIZE + x] = padding;
        continue;
      }
      tiles[z * SIZE + x] = {
        ground: grounds[view.getUint8(offset)],
        elevation: view.getFloat64(offset + 1, true),
        fertility: view.getFloat64(offset + 9, true),
        depth: view.getFloat64(offset + 17, true),
      };
      offset += stride;
    }
    if (performance.now() - slice >= 5) {
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
      slice = performance.now();
    }
  }
  return { world: { ...metadata, tiles }, fingerprint };
}
export type LoadedMap = Awaited<ReturnType<typeof unpackMap>>;
