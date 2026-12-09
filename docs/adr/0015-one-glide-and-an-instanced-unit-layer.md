# Keep one glide for formations and draw stationary people in an instanced layer

## Context

Two glide systems existed. The formation glide (`web/glide.ts`) replays the tiles a formation walked between two snapshots at a constant speed, faces it along its route and keeps selection rings and the command camera on the drawn position. A separate instanced unit layer also glided, along its own tracks. Both did the same job for formations, so two animations competed for one figure, and one of them had no facing, no tab-return handling and no tests of the kind `glide.ts` has.

Workers standing on tiles and civilians away from home were still part of the static town pieces. Every time one of them changed tile the whole town was rebuilt: houses, walls, fields, flags.

## Decision

Formations and sighted enemy contacts glide with `Glide`, and nothing else animates them.

Workers on tiles and civilians away from home are drawn by `UnitLayer` (`web/units.ts`). Each part of a model is one instance of a shared geometry, so the layer costs one draw call per geometry. A snapshot moves instances in place and rebuilds them only when a unit appears, leaves or changes look. The layer has no animation: these people jump to their new tile, as they did before. Their models are built from the same parts (`web/shapes.ts`) as the figure drawn for a formation, so a look is defined once.

Seedbeds and crops are instanced too, one draw call for the beds and one per growth stage.

## Consequences

A worker or a civilian changing tile no longer rebuilds the town pieces. Formations keep their facing and route handling, and the crowd models of ADR 14 attach to the same glide. People in the unit layer do not slide between tiles; if that is wanted, the tiles they walk are not in the snapshot, so it would need the same route replay `Glide` does for formations, driven from this layer. The layer reads `Snapshot` data only and holds no game rules.

## Status

Accepted.
