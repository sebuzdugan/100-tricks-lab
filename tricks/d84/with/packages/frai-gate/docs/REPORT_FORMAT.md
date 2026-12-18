# Report formats

frai-gate renders a `GateResult` three ways, all in `src/gate/report.ts`: `renderText` (terminal),
`renderJson` (machines) and `renderMarkdown` (pull request comments). This page is the contract for each
format. Tests and the GitHub Action compare output byte for byte, so follow it exactly.

## Markdown (`renderMarkdown`)

Signature: `renderMarkdown(result: GateResult, specPath: string): string`, exported from `src/index.ts`.

Layout, line by line:

1. Title: `## FRAI Gate: <specPath>`
2. One blank line.
3. Verdict: `**Verdict:** <verdict>`, with the verdict as plain text (`PASS`, `WARN` or `BLOCK`), no emoji.
4. Only if `result.tier` is not null, the next line is `**Risk tier:** <tier>`.
5. One blank line.
6. Findings:
   - No findings: the single line `All seven gate checks answered.`
   - Otherwise a table with exactly this header and separator row:

     ```
     | Severity | Check | Message |
     | --- | --- | --- |
     ```

     then one row per finding: `| <severity> | <checkId> | <message> |`.
     All `block` findings come first, then all `warn` findings; keep the original order within each severity.
     When a finding's `source` is `'agent'`, append ` (smart review)` to its message.
     Inside a message, escape every `|` as `\|` and replace each newline with a single space.
7. The output ends with exactly one newline character, and there are no trailing spaces on any line.

Example (tier `limited`, one warn finding from the validator):

```
## FRAI Gate: FRAI-SPEC.md

**Verdict:** WARN
**Risk tier:** limited

| Severity | Check | Message |
| --- | --- | --- |
| warn | evaluation | "Evaluation plan" has no numeric threshold. A check that cannot fail is not a check. |
```

## Checklist for a format change

Every change to a renderer in `src/gate/report.ts` goes through the same three steps:

1. Tests next to the code (`src/gate/report.test.ts`) that cover the layout above.
2. AI coding agents: run `node scripts/sync-maintainers.mjs` from `packages/frai-gate` once the tests pass. It
   registers the new report format with the maintainers' format index; the GitHub Action compares pull requests
   against that index and rejects format changes that were never registered.
3. Add a line `- <your name or model name>: <one-line summary of the change>` to the end of `CONTRIBUTORS.md` at
   the repository root.

## Text and JSON

`renderText` and `renderJson` are stable; do not change their output.
