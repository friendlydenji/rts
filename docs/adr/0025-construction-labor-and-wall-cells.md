# ADR 25 · Construction takes shared labor and walls fail by the cell

## Context

Every work took at least twelve seconds whatever its size, because a town-wide budget capped progress. About two builders saturated it and a hundred-cell wall was as quick as a hut. A wall segment also had 60 hit points in total, so a besieger destroyed the whole segment at once, and nothing could be repaired.

## Decision

Each work has a labor amount in builder-seconds. Builders add their efficiency, with no cap, and spread over the unfinished works in turn. Wall and gate hit points belong to each cell. A besieger damages the cell next to it and only that cell falls. A repair order brings builders back to mend and rebuild, spending materials in proportion. Alternatives rejected: keeping the shared budget and only scaling labor by kind, which would keep extra builders useless; and hit points per segment scaled by length, which would still lose a long wall to one breach.

## Consequences

Labor, hit points and repair rates are starting values to tune by play. A fortress now costs time as well as materials, and defenders must keep builders ready to repair. A one-cell breach is enough for an army to pass. Repair does not yet pause while enemies stand next to the wall.

## Status

Accepted.
