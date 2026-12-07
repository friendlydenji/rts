import { parentPort, workerData } from "node:worker_threads";
import { generateMap, type MapSpec } from "../world/transfer";

const map = generateMap(workerData as MapSpec);
parentPort!.postMessage(map, [map.data]);
