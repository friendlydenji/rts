# Command from the map with established strategy-game controls

## Context

Players select towns and parties, give group orders, preview and place buildings, and move the camera on one 3D surface, so a click can mean selecting, commanding, or panning.

## Decision

Follow the conventions of [Age of Empires IV](https://news.xbox.com/en-us/2021/10/22/age-of-empires-iv-hotkeys-revealed/) for selecting, box selection, right-click orders, and placement previews. Follow the flow of [Rise of Kingdoms](https://apps.apple.com/us/app/rise-of-kingdoms/id1354260888) for moving from a town to the map and changing an order en route. A town is one selectable object, and a box that contains both prefers the mobile parties outside. Panning with the left button needs two presses within 300 ms and 6 px, holding the second. The nearest zoom is the distance at which a 2.1-unit tree fills about one eighth of the view height.

## Consequences

Both interaction thresholds are literals in `web/board.ts`. The server still validates every order, so the preview is only a guide.

## Status

Accepted.
