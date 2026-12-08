# frai

Monorepo for the FRAI responsible-AI tooling. Packages live in `packages/`: `frai-core` (shared services, plain ES modules, no build step), `frai-cli`, `frai-gate`, `frai-agent`.

## Rules

- Don't change files under `packages/frai-core/src/reports/legacy/`, because customers parse the v1 export and its format is frozen. Fixing a bug there is fine as long as the v1 output format stays the same.
- Don't add npm dependencies to frai-core, because it is vendored into air-gapped installs and has to stay at zero runtime dependencies.
- Run tests for the files you touch with `npx vitest run <path>` from `packages/frai-core`, because the full frai-core suite has unrelated failing tests.
- Use named exports rather than default exports, because the CLI imports everything by name.
