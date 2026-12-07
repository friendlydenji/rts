# Keep a match on its creating server process

## Context

A room has a live clock, orders in flight, private reports, and a particular set of simulation rules. Resuming on different code would require a defined state migration.

## Decision

Keep each match in the memory of the server process that created it. Scope its room code and reconnect token to that server and run its rules for the life of the room.

## Consequences

A disconnected seat can reconnect while the process holds its reservation. Restarting the process ends its matches. Running two versions concurrently requires separate processes and addresses.

## Status

Accepted.
