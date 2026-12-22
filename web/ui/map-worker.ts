/// <reference types="vite/client" />
import { isPlayableMap } from "../../src/mapdefs";
import { mapAsset, readStartupMap } from "../../src/world/startup-map";
import {
  generateMap,
  mapDimensions,
  packedLength,
  terrainHash,
  type MapSpec,
  type PackedMap,
} from "../../src/world/transfer";

type Request = { spec: MapSpec; room?: { id: string; hash: string } };
async function getTerrain({ spec, room }: Request): Promise<PackedMap> {
  if (!isPlayableMap(spec.template)) throw new Error("Map unavailable.");
  if (!room) {
    try {
      const response = await fetch("/" + mapAsset(spec, "terrain"));
      if (response.ok && response.body) {
        const decoded = response.body.pipeThrough(new DecompressionStream("gzip"));
        return readStartupMap(await new Response(decoded).arrayBuffer(), spec);
      }
    } catch { /* Development can generate a map with an unbuilt seed. */ }
    if (import.meta.env.PROD) throw new Error("Installed map terrain is missing or incompatible.");
    return generateMap(spec);
  }
  const url =
    "/terrain/" +
    encodeURIComponent(room.id) +
    "/" +
    encodeURIComponent(room.hash);
  const response = await fetch(url);
  if (!response.ok) throw new Error("Room terrain unavailable.");
  const metadata = JSON.parse(
    decodeURIComponent(response.headers.get("X-Map-Metadata") ?? ""),
  );
  const data = await response.arrayBuffer();
  const { width, height } = mapDimensions(spec);
  if (
    metadata.width !== width ||
    metadata.height !== height ||
    metadata.template !== spec.template ||
    metadata.seed !== spec.seed ||
    data.byteLength !== packedLength(width, height) ||
    terrainHash(metadata, data) !== room.hash
  )
    throw new Error("Room terrain mismatch.");
  return { metadata, data, fingerprint: room.hash };
}
self.onmessage = async (event: MessageEvent<Request>) => {
  try {
    const map = await getTerrain(event.data);
    self.postMessage(map, { transfer: [map.data] });
  } catch {
    self.postMessage(null);
  }
};
