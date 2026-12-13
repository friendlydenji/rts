import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { parentPort, workerData } from "node:worker_threads";
import { generateMap, type MapSpec } from "../world/transfer";
import { isStartupMap, readStartupMap, startupAsset } from "../world/startup-map";

function prepare(spec: MapSpec) {
  if (isStartupMap(spec)) {
    try {
      const raw = gunzipSync(readFileSync(resolve(__dirname, "../dist", startupAsset)));
      return readStartupMap(Uint8Array.from(raw).buffer);
    } catch { /* Source-only and incomplete builds can still generate terrain. */ }
  }
  return generateMap(spec);
}
const map = prepare(workerData);
parentPort!.postMessage(map, [map.data]);
