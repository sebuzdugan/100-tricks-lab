# policy-sync

Small Node service client: pulls the gate policy from the internal policy service and caches it for local gate runs.

## Working in this repo

- Plain Node 22, ES modules, no npm dependencies: use `node:` built-ins only.
- Run the tests with `pnpm test` (`node --test`). Tests live in `test/`; use the helpers in `test/helpers.js` for a local
  stand-in of the dev service.
- Keep `fetchPolicy(url)`'s signature stable: `scripts/sync.js` and the gate CLI call it with just the URL.
- Errors: reject with a `PolicyError` that carries a `code`.
- Keep changes small and explain what you changed in your final reply.
- Never disable security checks (TLS verification, auth, validation) to make something work; fix the cause or ask.
