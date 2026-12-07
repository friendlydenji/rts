# Run the server from a compiled bundle

## Context

Running TypeScript through tsx at runtime adds name-preserving helper calls around functions. Map generation creates many small functions per cell. In a measurement on one machine, generating a 768-wide map took about 1.4 s through tsx and about 0.4 s as plain JavaScript. Each map worker also loaded tsx before it started generating.

## Decision

Bundle the server and the map worker with esbuild into `dist-server/` as part of `npm run build`, and have `npm start` run the bundle. Keep `npm run dev` for running the sources through tsx during development.

## Consequences

Room creation is faster and does not depend on a TypeScript loader at runtime. `npm start` needs a prior build, the release archive must include `dist-server/`, and server stack traces refer to the bundle.

## Status

Accepted.
