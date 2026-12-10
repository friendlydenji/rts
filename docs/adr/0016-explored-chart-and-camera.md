# Remember explored land on a parchment chart, and keep the camera above ground

## Context

Fog of war only showed what the realm sees right now, so land the units had crossed went dark again and there was no sense of progress. The camera could not come close enough to read individual soldiers, it could sink into hills, and the only way to pan was dragging.

## Decision

The browser remembers every cell the realm has seen. `web/explored.ts` adds the sight diamonds from each snapshot, using the same shape the server uses for vision, and keeps the result in local storage per map and realm. A saved record is dropped if game time runs backwards, which means a new game started on the same map.

When the camera is zoomed out to the whole map, a parchment chart fades in over the 3D view (`web/parchment.ts`). Terrain is painted once. The explored set decides what shows, with a softened ragged edge, and unexplored land stays blank paper. Towns, objectives and units are drawn on top. While the chart fully covers the view the 3D scene is not drawn. Clicking the chart flies the camera down to that spot.

The camera also changed. It can come about 5 tiles from the ground, so soldiers fill the screen. Every frame the focus point follows the terrain and the camera is kept above the ground below it. A cursor held for a moment near the edge of the window pushes the view that way, faster the farther the camera is out. The title bar above the map counts as the top edge, and a cursor that slips out of the window at the sides or bottom keeps pushing until it returns or the page loses focus. The chart canvas sits beside the map element rather than inside it, so code that looks for the map's canvas still finds only the 3D view.

## Consequences

The memory lives in one browser. Land explored on another device, or while the page was closed, is not on the chart. Keeping it on the server would fix that but means sending a map-sized set with every snapshot or adding deltas, which ADR 4 avoids, so it is left for when it is needed. The unexplored area shows nothing, including towns the realm has not seen. The corner minimap still shows the whole map and could use the same memory later.
