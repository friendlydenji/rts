import { promisify } from "node:util";
import { gzip } from "node:zlib";
import { Worker } from "node:worker_threads";
import {
  mapKey,
  unpackMap,
  type LoadedMap,
  type MapSpec,
  type PackedMap,
} from "../world/transfer";

type RoomMap = LoadedMap & { packed: PackedMap };
export const roomTerrain = new Map<string, PackedMap>();
const gzipAsync = promisify(gzip);
const compressed = new WeakMap<PackedMap, Promise<Buffer>>();
/** Compresses a packed map once, off the main thread, and shares the result. */
export function compressedTerrain(map: PackedMap): Promise<Buffer> {
  let result = compressed.get(map);
  if (!result) {
    result = gzipAsync(Buffer.from(map.data));
    compressed.set(map, result);
    result.catch(() => compressed.delete(map));
  }
  return result;
}
const cached = new Map<string, RoomMap>();
const pending = new Map<string, Promise<RoomMap>>();
let queue: Promise<void> = Promise.resolve();

async function generate(spec: MapSpec) {
  const packed = await new Promise<PackedMap>((resolve, reject) => {
    const worker = new Worker(new URL("./map-worker.cjs", import.meta.url), {
      workerData: spec,
    });
    worker.once("message", resolve);
    worker.once("error", reject);
    worker.once("exit", () =>
      reject(new Error("Map worker exited before delivery.")),
    );
  });
  return { ...(await unpackMap(packed)), packed };
}

export function loadMap(spec: MapSpec): Promise<RoomMap> {
  const key = mapKey(spec),
    existing = cached.get(key);
  if (existing) {
    cached.delete(key);
    cached.set(key, existing);
    return Promise.resolve(existing);
  }
  const running = pending.get(key);
  if (running) return running;
  if (pending.size >= 4)
    return Promise.reject(new Error("Map generation queue is full."));
  const result = queue
    .then(() => generate(spec))
    .then((map) => {
      if (cached.size >= 2) cached.delete(cached.keys().next().value!);
      cached.set(key, map);
      return map;
    })
    .finally(() => pending.delete(key));
  pending.set(key, result);
  queue = result.then(
    () => {},
    () => {},
  );
  return result;
}
