import {
  mapKey,
  unpackMap,
  type LoadedMap,
  type MapSpec,
  type PackedMap,
} from "../../src/world/transfer";
const cache = new Map<string, LoadedMap>();
let pending:
  | { key: string; promise: Promise<LoadedMap>; cancel: () => void }
  | undefined;

export function loadMap(
  spec: MapSpec,
  room?: { id: string; hash: string },
): Promise<LoadedMap> {
  const key = mapKey(spec) + (room?.hash ?? "");
  if (pending?.key === key) return pending.promise;
  pending?.cancel();
  const existing = cache.get(key);
  if (existing) return Promise.resolve(existing);
  const worker = new Worker(new URL("./map-worker.ts", import.meta.url), {
    type: "module",
  });
  let cancel = () => {};
  const promise = new Promise<PackedMap>((resolve, reject) => {
    cancel = () => {
      worker.terminate();
      reject(new DOMException("Map changed", "AbortError"));
    };
    worker.onmessage = (event: MessageEvent<PackedMap | null>) =>
      event.data
        ? resolve(event.data)
        : reject(new Error("Could not verify the terrain for this room."));
    worker.onerror = () => reject(new Error("Map generation failed."));
    worker.postMessage({
      spec: { seed: spec.seed, template: spec.template, mapSize: spec.mapSize },
      room,
    });
  })
    .then(unpackMap)
    .then((map) => {
      if (pending?.key === key) {
        if (cache.size >= 2) cache.delete(cache.keys().next().value!);
        cache.set(key, map);
      }
      return map;
    })
    .finally(() => {
      worker.terminate();
      if (pending?.promise === promise) pending = undefined;
    });
  pending = { key, promise, cancel };
  return promise;
}
