# Use walkability to determine fortification

## Context

Players can fortify a valley with short wall segments if the surrounding terrain actually blocks movement. A count of completed walls cannot detect a remaining bridge or a gap.

## Decision

Represent walls by occupied cells and evaluate enclosure using completed barriers and natural ground that blocks walking. Recompute the affected defense and movement data when barriers change.

## Consequences

Closing a genuine gap can fortify a town, and breaking a segment can reopen it. The build preview can only account for objects visible to the placing realm.

## Status

Accepted.
