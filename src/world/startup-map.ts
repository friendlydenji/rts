import { akitsu } from "../mapdefs/akitsu";
import type { MapSpec, PackedMap } from "./transfer";
import { packedLength, terrainHash } from "./transfer";

export const startupMap = { template: akitsu.id, seed: 76392, mapSize: akitsu.size.width };
export const startupAsset = "terrain/akitsu-start.bin.gz";
export function isStartupMap(spec: MapSpec) {
  return spec.template === startupMap.template && spec.seed === startupMap.seed;
}

export function readStartupMap(bytes: ArrayBuffer): PackedMap {
  const size = new DataView(bytes).getUint32(0, true);
  const { metadata, fingerprint } = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, size)));
  const data = bytes.slice(4 + size);
  if (!isStartupMap(metadata) || metadata.width !== akitsu.size.width || metadata.height !== akitsu.size.height ||
      data.byteLength !== packedLength(metadata.width, metadata.height) || terrainHash(metadata, data) !== fingerprint)
    throw new Error("Invalid startup terrain");
  return { metadata, data, fingerprint };
}
