# ADR 24 · Guerrilla march hides formations in forest and fog

## Context

Akitsu is mostly forest, but forest only slowed movement and hid nobody. Two checks also leaked what an enemy could not see: a march slowed whenever any enemy was within 24 cells, and the battle flag counted any enemy within three. Visibility was decided in three places.

## Decision

A formation chooses normal or guerrilla march. Hiding is derived from that choice, the terrain around the formation and the weather, and is never stored. One function decides whether a realm can make out a party, and every check that reacts to enemy formations uses it, so a hidden formation changes nothing its enemy can observe. The rule is a map flag, enabled for Akitsu only. Other maps keep their code paths and results. Alternatives rejected: hiding in marked forest patches only, as in Age of Empires 4, and hiding that depends on formation size, which would have made large armies unable to hide at all.

## Consequences

Detection radii, the 1.5 first-strike factor, the five people per forest cell and the speed curve are starting values to tune by play. Strikes from hiding resolve when the enemy arrives, because a march covers several cells per second and combat rounds come every six. Road building is not part of this decision. A hidden party's own realm sees it, as the owner's panel shows.

## Status

Accepted.
