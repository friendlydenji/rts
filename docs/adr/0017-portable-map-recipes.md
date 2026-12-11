# ADR 17 · Portable map recipes

## Context

Country maps need authored geography that can be reused across engines. Lobbies and game rules also need a fixed playable size, pace, and feature flags for each map.

## Decision

Store geography in a versioned JSON recipe. Keep playable dimensions and rules in a TypeScript map definition. The schema checks field names, geometry, coordinates, and biome references before rasterization. A change to the meaning of a field requires a new recipe version and a documented migration.

Coordinates run from 0 to 1 independently along each axis, with the north row at z = 0. A recipe's aspect records its design proportions. Ridge width describes the falloff radius and river width describes the full channel width, each as a fraction of the shorter output edge. Fords are located by fractional distance along a river. Coast and lake polygons define the waterline. Sea level provides the vertical datum for relief.

## Consequences

A single recipe can generate terrain at multiple resolutions. The browser and server workers share the rasterizer, and tooling can also read its river-channel mask. Existing procedural maps retain their generation path. The engine definition sets the resolution used in play.

## Status

Accepted.
