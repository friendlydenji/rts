// Development entry: loads the TypeScript worker through tsx.
// Production builds replace this file with dist-server/map-worker.cjs.
require("tsx/cjs");
require("./map-worker.ts");
