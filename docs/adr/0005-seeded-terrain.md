# Generate terrain locally and check agreement

## Context

Terrain is public and large. Rendering and placement previews need the same ground as server pathfinding. Floating-point terrain calculations can vary between JavaScript engines.

## Decision

Identify the map by seed, template, and size. Generate it on both ends and compare a fingerprint of the public terrain with the server value. Use authoritative terrain when the local result differs.

## Consequences

Most seats can enter a room without downloading tile data. A mismatch requires an extra transfer. The fingerprint checks agreement, while the server retains authority over every order.

## Status

Accepted.
