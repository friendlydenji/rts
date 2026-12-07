# Store terrain cells in typed arrays

## Context

A 768-wide map has about 590,000 cells. Keeping one object per cell cost about 65 MB of heap per world in a Node 22 measurement, and each distinct map held by the cache or by a room kept its own copy alive. The garbage collector had to trace all of those objects.

## Decision

Store ground type, elevation, fertility, and depth in four parallel typed arrays behind a `Tiles` class. Keep elevation, fertility, and depth as 64-bit floats and keep the packed wire format unchanged. Cells past the map width keep their river padding values.

## Consequences

A 768-wide map takes about 14 MB, and unpacking it is a single pass. Terrain fingerprints are identical to the object-based version for 24 combinations of template, size, and seed, and a 120-year campaign produced identical populations, stores, and views once random identifiers were ignored. Callers read `tiles.ground(at)` and `tiles.elevation[at]`. Only world generation writes terrain, so rooms can share a cached map. Storing 32-bit floats would halve memory again but would change gameplay values and every fingerprint.

## Status

Accepted.
