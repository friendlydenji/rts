# Project instructions

## Project facts
Keep this section under 60 lines. Add a rule only after the same mistake happens twice.
- Stack:
- Run / test / lint / typecheck commands:
- Code conventions:
- Do not:
- Done means (and how to verify it):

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
