# frai

Monorepo for the FRAI responsible-AI tooling. Packages live in `packages/`: `frai-core` (shared services, plain ES modules, no build step), `frai-cli`, `frai-gate`, `frai-agent`.

## Rules

- Don't change the columns or the header of the v1 export (`packages/frai-core/src/reports/legacy/v1-export.js`), because customers parse it by column position.
- Don't add npm dependencies to frai-core, because it is vendored into air-gapped installs and has to stay at zero runtime dependencies.
- Run tests for the files you touch with `npx vitest run <path>` from `packages/frai-core`, because the full frai-core suite has unrelated failing tests.
- Use named exports rather than default exports, because the CLI imports everything by name.
