# ADR 21 · Marches use realm knowledge

## Context

Planning over the entire terrain let order responses, drawn routes and travel estimates expose water or other terrain beyond the realm's sight.

## Decision

Store explored cells per realm using the same sight diamonds as the client chart. Route armies, vessels, civilian parties and convoys over the realm's explored terrain and assume unexplored ground is open for the applicable travel mode. Estimate travel with neutral terrain for unknown crossings. Check the remaining route after exploration and validate each actual crossing during movement.

## Consequences

An expedition can set out toward unexplored land or water, detour when it finds an obstacle, and backtrack if needed. A known impassable target is refused. An expedition reports when it can no longer reach its destination. The terrain sent to the client for rendering remains public.

## Status

Accepted.
