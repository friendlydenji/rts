const { parentPort, workerData } = require("node:worker_threads");
require("tsx/cjs");
const { generateMap } = require("../world/transfer.ts");
const map = generateMap(workerData);
parentPort.postMessage(map, [map.data]);
