# ADR 26 · Forest wears out in a per-room overlay

## Context

Wood came from one fixed tile per town that never ran out, while the guerrilla rules made forest the main source of cover. Forest is terrain, which rooms share and never mutate, so cutting it could not change the terrain itself.

## Decision

Each room keeps a sparse overlay of forest density, 1 where untouched and 0 where cleared. One helper reads terrain and overlay together, and hiding, movement speed, tree drawing and the realm view all use it. Woodcutters work the nearest forest cells, three to a cell while others are free. A cell regrows as fast as three woodcutters clear it, so three or fewer never thin it, and a cleared cell stays cleared. The rule is a map flag for Akitsu only. A realm is told only of changed cells it has seen, and the browser replants only the tree patches that differ. Alternatives rejected: changing terrain tiles, which rooms share; and an explicit replanting order, which the sustainable-cutting rule stands in for.

## Consequences

The numbers are starting values: three woodcutters per cell, a cell cleared in ten minutes by four, a density of 0.4 for cover. Today each founding site has one forest tile beside it and the next forest about twenty cells away, so more than three woodcutters add little wood until fortresses can be placed inside forest. A cleared cell keeps its forest ground colour; only trees change. A heavily cut forest adds to every realm view, capped at 6,000 cells.

## Status

Accepted.
