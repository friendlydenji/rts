# Generate maps in workers and reuse terrain

## Context

Room creation and lobby previews generate hundreds of thousands of cells. Synchronous generation occupies the same thread needed for existing room updates or browser input.

## Decision

Generate terrain in a worker on each platform and transfer packed cell data. Cache recently generated public terrain by specification. Share identical pending requests on the server and bound the generation queue.

## Consequences

Existing rooms can continue ticking during generation. Cache entries consume memory, and an uncached map still takes time to generate, unpack, and render.

## Status

Accepted.
