# ADR 28 · Draw Akitsu's buildings as generated Japanese models

## Context

Akitsu's people already had their own characters, but its homes, stores, halls, gates, towers and walls were still a few boxes, cones and cylinders, so a town did not read as a Japanese town. Third-party building packs in that style were paid or had unclear licences.

## Decision

Generate the models in the repository, as the Akitsu characters are. `scripts/akitsu-buildings.py` writes one small GLB with a node per building: a thatched farmhouse for homes and Housing, a plaster and black-tile storehouse for the Granary, a tiled hall for the Barracks, a forge, an open workshop, a boat shed, a stable, a roofed gate, a watchtower, a raised depot, and a tile-capped wall segment. Colours are baked as vertex colours in linear space on one material. Nothing else is needed to rebuild the file.

Which model stands for which building, how large it is drawn, and how a wall turns are data in `web/core/looks.ts`. The Three.js adapter queues the finished buildings of the static scene pieces and draws one instanced mesh per model (`web/render/three/buildings.ts`). Only the Akitsu artwork profile names a building file, so other profiles and a failed load keep the primitive shapes. Sites under construction keep their scaffolding shapes, and flags, roads, the city's outer wall and vessels stay as they were.

The profile lists the file so that the release bake keeps it.

## Consequences

The buildings are stylised and flat-coloured, not textured. Changing one means editing the script and running it again. Buildings are drawn larger than a tile so they stand above the people beside them, which can make neighbouring buildings touch. All finished buildings of one kind cost one draw call.

## Status

Accepted.
