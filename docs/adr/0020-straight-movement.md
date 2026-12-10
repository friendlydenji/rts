# ADR 20 · Straight movement on an eight-direction grid

## Context

Four-direction routes use two edges to cross a tile corner. This makes movement longer and draws sharp turns even across open terrain.

## Decision

Allow diagonal moves when both orthogonal side cells are passable. Use octile A* and rasterize clear segments into adjacent cells. Charge diagonal travel by its geometric length. Recheck diagonal clearance as a formation walks in case a wall or gate has changed since it received the order.

## Consequences

Open-ground marches follow the line toward their destination to within one tile. The existing four-connected component labels still work because any legal diagonal has an equivalent orthogonal connection. The client glide already interpolates by segment length. Walls and territory calculations continue to use edge adjacency. The T5b benchmark records the cost of longer searches around obstacles.

## Status

Accepted.
