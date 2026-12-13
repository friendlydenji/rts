import { resolve } from "node:path";
import { readFileSync } from "node:fs";
import { gunzipSync } from "node:zlib";
import { parentPort, workerData } from "node:worker_threads";
import { generateMap, type MapSpec } from "../world/transfer";
import { mapAsset, readStartupMap } from "../world/startup-map";

function prepare(spec: MapSpec) {
  if (process.env.MARCHWATER_GENERATE_MAPS === "1") return generateMap(spec);
  const distribution = resolve(__dirname, __filename.endsWith(".ts") ? "../../dist" : "../dist");
  const raw = gunzipSync(readFileSync(resolve(distribution, mapAsset(spec, "terrain"))));
  return readStartupMap(Uint8Array.from(raw).buffer, spec);
}
const map = prepare(workerData);
parentPort!.postMessage(map, [map.data]);
