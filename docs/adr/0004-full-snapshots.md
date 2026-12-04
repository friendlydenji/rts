# Deliver complete private snapshots

## Context

A reconnecting seat needs the latest filtered view. Page selection, visibility, and the selected town can change independently of a player order.

## Decision

After a simulation tick, send each connected seat a full private view. Between ticks, coalesce changes and refresh the seats whose views may have changed.

## Consequences

Each snapshot stands on its own, including after reconnect. Recomputing complete views costs CPU and bandwidth. Pagination bounds the individual register sent in a view.

## Status

Accepted.
