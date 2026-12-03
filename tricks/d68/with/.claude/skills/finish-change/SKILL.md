---
name: finish-change
description: How to carry a code change in this pnpm monorepo through to done: edit the right package's src, build it, run its tests, smoke-test the CLI when relevant, and report what was run. Use this skill whenever you are implementing a fix, feature, or refactor in a package of this repo, or wrapping up such a change, even if the user doesn't say "finish" or mention building or testing.
---

# Finishing a change

This repo is a pnpm workspace with several packages. A change counts as finished when the right package has been changed, built, and tested, and the user can see exactly what was run. Follow these steps in order.

## 1. Find the package and change only its `src`

Work out which package the task is about. Check the package names in the `package.json` files, and match them against the paths, modules, or CLI commands the task mentions. Make your edits in that package's `src/` files.

Keep changes inside the one package. Built output (`dist/`, `lib/`, etc.) is generated, so editing it by hand gets overwritten on the next build. Edits to other packages make the change harder to review. If the task really does need changes in a second package, tell the user instead of spreading edits around without saying so.

## 2. Build it

```bash
pnpm --filter <package> build
```

`<package>` is the `name` field from the package's `package.json`. If the build fails, fix the cause in `src/` and build again before going on. Tests and CLI runs against a stale or broken build tell you nothing.

## 3. Run its tests

```bash
pnpm --filter <package> test
```

If tests fail, work out whether your change caused it and fix `src/`. If a failure clearly has nothing to do with your change, say so in the report. Don't hide it.

## 4. If the task names a CLI command, run it once

When the task mentions a CLI command, run the **built** CLI once with arguments that exercise the change. Check that the output is what the task expects. Tests can pass while the real command still prints the wrong thing, so this catches problems the tests miss. One run is enough. This is a smoke check, not a test suite.

## 5. Leave test files alone unless asked

Don't edit, add, or delete test files unless the task asks for tests. Tests are the reference your change is checked against. If you change them to make them pass, that check stops meaning anything. If a test looks wrong, or seems to block a correct change, explain why in your report and leave the file as it is.

## 6. Report the commands and results

End with a short summary of every command you ran and how it turned out. Use this format:

```
Changed: <package> — <files edited under src/>

Commands:
- pnpm --filter <package> build — passed
- pnpm --filter <package> test — passed (N tests) / failed: <short reason>
- <cli command> — output: <key lines or summary>; matches expectation: yes/no
```

Report results as they actually happened. If a step failed or was skipped, say so and give the reason.
