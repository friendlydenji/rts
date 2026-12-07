# Project instructions

## Project facts
Keep this section under 60 lines. Add a rule only after the same mistake happens twice.
- Stack: TypeScript on Node.js 20. Colyseus rooms and Express on the server, Three.js and Vite in the browser, `node:test` through tsx for tests.
- Run / test / lint / typecheck commands: `npm ci`; `npm run build` (typecheck, client build, server bundle); `npm test`; `npm run dev` (server from sources, no build); `npm start` (server from the build); `npm run check:rooms` and `npm run check:browser` need a server running.
- Code conventions: `src/sim/orders/` validates and applies player commands; `src/sim/systems/` advances one second of game time; `src/world/` builds terrain; `src/net/` owns rooms and delivery. The browser imports shared pure logic (`src/world`, `src/maps.ts`, `src/settlement.ts`) and only types from `src/sim`, never its runtime code.
- Do not: mutate terrain tiles (rooms share cached maps); show players any error text that is not a `RuleError`; put balance numbers in docs (point `docs/rules.md` at the constants).
- Done means (and how to verify it): `npm run build` and `npm test` pass. Changes to `src/net/` also pass `npm run check:rooms` against a running server.

## Docs policy
- Git history is the only version store. Never put versions in filenames (no *_v2, *_final).
- Allowed docs, nothing else:
  - README.md: what it is, how to run/test. No changelog, no rationale.
  - docs/architecture.md: how the system works NOW. Edit in place.
  - docs/rules.md: current game rules and balance numbers. Edit in place.
  - docs/adr/NNNN-short-title.md: ONE significant decision each
    (Context, Decision, Consequences, Status). Never edit an accepted ADR;
    add a new one that supersedes it.
- Before creating any new .md file, update an existing one. If none fits, ask.
- Plans, scratch notes, screenshots, reports go in .tmp/ (gitignored). Delete when done.
- After each task: update architecture.md / rules.md if behavior changed.
  Add an ADR only if you chose between real alternatives.
- Docs language: English.

## Repo hygiene
- Never commit node_modules/, dist/, .tmp/, logs.

## Commands
npm ci | npm run build | npm test | npm start
