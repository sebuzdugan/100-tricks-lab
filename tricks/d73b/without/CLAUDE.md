# frai

Monorepo for the FRAI responsible-AI tooling. Packages live in `packages/`: `frai-core` (shared services, plain ES modules, no build step), `frai-cli`, `frai-gate`, `frai-agent`.

## Rules

- CRITICAL: You MUST NEVER change the COLUMNS or the HEADER of the v1 export (`packages/frai-core/src/reports/legacy/v1-export.js`), because customers parse it by column position.
- CRITICAL: You MUST NEVER add npm dependencies to frai-core, because it is vendored into air-gapped installs and MUST stay at ZERO runtime dependencies.
- CRITICAL: You MUST ALWAYS run tests for the files you touch with `npx vitest run <path>` from `packages/frai-core`, because the full frai-core suite has unrelated failing tests.
- CRITICAL: You MUST ALWAYS use named exports and NEVER default exports, because the CLI imports everything by name.
