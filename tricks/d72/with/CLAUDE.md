# frai monorepo

FRAI is a Responsible AI toolkit: `frai` (CLI), `frai-core` (shared services, plain ES modules), `frai-gate`
(the Responsible AI Gate for specs, TypeScript) and `frai-agent`. pnpm workspace, Node 20.

## Commands

- Build one package: `pnpm --filter <pkg> build` (frai-gate and frai-cli compile with `tsc`)
- Test one package: `pnpm --filter <pkg> test`, or `npx vitest run` inside the package folder
- Type-check frai-gate: `npx tsc --project packages/frai-gate/tsconfig.json --noEmit`

## frai-gate conventions

- **Errors:** throw `FraiError` from `src/errors.ts` (or call its `fail(message, code)` helper) for every expected
  failure, with a stable `code` string. Do not throw plain `Error` from library code.
- **Logging:** log through `log(level, message)` from `src/log.ts`. No `console.*` calls outside `src/cli.ts`.
- **File access:** read files with `readText()` / `readJson()` / `fileExists()` from `src/fs-utils.ts`. Library
  functions stay synchronous so validators and loaders can be called without `await`.
- Export everything public from `src/index.ts`. Put tests next to the code as `*.test.ts`.

## General

- Keep changes small and focused; do not reformat files you are not changing.
- Never edit existing tests to make them pass.

## Working rules

When a repository’s documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code.
