import { MAP_CHOICES, isPlayableMap, mapDef } from "../mapdefs";
import { MAP_SIZES } from "./model";
import { mapDimensions, packedLength, terrainHash, type MapSpec, type PackedMap } from "./transfer";

export const builtSeed = 76392;
export const builtMaps: readonly MapSpec[] = MAP_CHOICES.flatMap(([template]) => {
  const def = mapDef(template);
  const sizes = def.kind === "recipe" ? [def.size.width] : MAP_SIZES;
  return sizes.map(mapSize => ({ template, seed: builtSeed, mapSize }));
});

export const startupMap = builtMaps[0];

export function mapAsset(spec: MapSpec, kind: "terrain" | "scene") {
  const name = spec.template.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-");
  return `terrain/${name}-${spec.mapSize}-${spec.seed}-${kind}.bin.gz`;
}

export function readStartupMap(bytes: ArrayBuffer, spec: MapSpec): PackedMap {
  const size = new DataView(bytes).getUint32(0, true);
  const { metadata, fingerprint } = JSON.parse(new TextDecoder().decode(new Uint8Array(bytes, 4, size)));
  const data = bytes.slice(4 + size);
  const { width, height } = mapDimensions(spec);
  if (!isPlayableMap(spec.template) || metadata.template !== spec.template || metadata.seed !== spec.seed ||
      metadata.width !== width || metadata.height !== height ||
      data.byteLength !== packedLength(width, height) || terrainHash(metadata, data) !== fingerprint)
    throw new Error("Invalid packaged terrain");
  return { metadata, data, fingerprint };
}
