# Keep simulation authority and realm visibility on the server

## Context

Players share a battlefield but scouts, contact reports, and covert visitors disclose different facts to each realm. A browser receiving all armies could inspect hidden forces.

## Decision

The room validates orders against the issuing seat and the authoritative game. It constructs a separate view for each realm and checks visibility for targeted field orders.

## Consequences

The browser can show its own formations in detail and remember observed contacts. Simulation changes must preserve both the order checks and the fields exposed in each view.

## Status

Accepted.
