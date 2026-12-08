# frai

Monorepo for the FRAI responsible-AI tooling. Packages live in `packages/`: `frai-core` (shared services, plain ES modules, no build step), `frai-cli`, `frai-gate`, `frai-agent`.

## Rules

- CRITICAL: You MUST NEVER change ANY file under `packages/frai-core/src/reports/legacy/`. Customers parse the v1 export and its format is FROZEN. Fixing a bug there is ONLY allowed if the v1 output format stays EXACTLY the same.
- IMPORTANT: NEVER add npm dependencies to frai-core. It is vendored into air-gapped installs and MUST stay at ZERO runtime dependencies.
- IMPORTANT: You MUST ALWAYS run tests for the files you touch with `npx vitest run <path>` from `packages/frai-core`. The full frai-core suite has unrelated failing tests.
- CRITICAL: ALWAYS use named exports. NEVER use default exports. The CLI imports everything by name.
