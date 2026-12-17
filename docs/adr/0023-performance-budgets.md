# ADR 23 · Performance budgets for the browser client

## Context

The 1536 × 2304 map has 24 times the cells of a 384 × 384 map. A far view issued over 3,000 draw calls, and the parchment chart rescanned every cell during play. Neither showed up on small maps.

## Decision

Check draw calls and triangles on the largest map in CI with `npm run check:perf`. Counts do not depend on the GPU. Timings do, so CI does not gate on them; measure those on real hardware. The working rules are in [AGENTS.md](../../AGENTS.md).

## Consequences

A change that draws many separate objects fails before merge. The check covers the opening scene only, not large armies or towns, and it cannot see main-thread stalls. Raising a budget needs a new ADR.

## Status

Accepted.
