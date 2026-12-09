# Draw armies and convoys with glTF characters

## Context

Formations were drawn from a few boxes and spheres, one figure per formation, and they looked the same whatever the formation held. The snapshot already tells the browser how many people a formation has, which jobs they hold, and what a convoy carries, but none of it was visible.

## Decision

Draw armies and convoys as a crowd of figures. `web/formation.ts` decides how many figures to draw, what role each has, and where each stands. About one figure stands for six people, at most 24 per formation. Mounted troops lead, archers follow, and a convoy shows up to three carts that fill with its stock.

Foot soldiers and riders use the Knight and archers use the Rogue_Hooded model from the KayKit Adventurers pack, which is licensed CC0 (the licence text is in `web/public/models`). Only the animations the game plays are kept (idle, walk, run, seated) and the texture is reduced to 256 pixels, so each file is under 750 kB. The pack has no horses or carts, so `web/mounts.ts` builds them from flat-shaded shapes. Vessels and civilians keep the simple figure. If the models fail to load, every formation keeps the simple figure.

Figures far from the camera keep their pose, and a formation at rest stops animating, so the page only redraws while something moves.

## Consequences

Figures are separate objects rather than part of the batched scene pieces. Their cost grows with the number of formations on screen, so the 24-figure cap and the distance cut-off are the levers if frame time suffers. Enemy formations show only what the snapshot reveals: an unknown size is drawn as a few swordsmen, tinted, and the jobs appear only when a watchtower reveals them. A different art pack can replace the models by keeping the mesh and animation names that `web/actors.ts` expects. Seated riders use a chair-sitting clip, so their legs do not straddle the horse.

## Status

Accepted.
