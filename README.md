<h1 align="center">100 AI coding tricks, tested</h1>

<p align="center">
One popular AI coding tip a day, for 100 days.<br>
Run on real code with the trick and without it, graded by tests the agent never sees.<br>
<b>Every run, diff and log in this repo.</b>
</p>

<p align="center">
<a href="https://sebuzdugan.com/newsletter?utm_source=github&amp;utm_medium=readme&amp;utm_campaign=100-tricks">Get the tricks that held up each week in The Top K, free every Monday →</a>
</p>

<p align="center">
  <img src="assets/cards/d15.png" alt="Day 15 card" width="480">
</p>

## Why

Most AI coding advice is somebody's good day. This is a measurement: same repo, same tasks, same model, one thing changed.

Nothing is cherry-picked. Days where the trick did nothing get posted too.

## How one day works

```mermaid
flowchart LR
  A["📌 One popular trick"] --> B["🧪 4 real tasks<br>in a real repo"]
  B --> C["▶️ 12 runs WITH it"]
  B --> D["▶️ 12 runs WITHOUT it"]
  C --> E["🔒 Hidden tests<br>grade every run"]
  D --> E
  E --> F{"Verdict<br>rule fixed in advance"}
  F -->|passes more| G["✅ KEEP"]
  F -->|passes fewer| H["❌ CUT"]
  F -->|same| I["🟡 OPTIONAL"]
  G --> J["📘 The Playbook"]
  H --> J
  I --> J
```

The verdict rule is written down **before** the runs, in [PROTOCOL.md](PROTOCOL.md). Every change to it is dated in that file's log.

## The Playbook so far

| Day | The trick | Result | Verdict |
|---|---|---|---|
| 1 | The viral 65-line rules file | 7/12 vs 7/12 | 🟡 optional |
| 2 | Let `/init` write the rules file | 10/12 vs 10/12 | 🟡 optional |
| 3 | Short rules file (49 lines) vs long (582) | 8/12 vs 8/12, short ran faster | ✅ keep |
| 4 | The SuperClaude framework | 7/12 vs 9/12 | ❌ cut |
| 5 | One rules file per package | 8/12 vs 8/12 | 🟡 optional |
| 6 | An ARCHITECTURE.md map, read first | 9/12 vs 7/12 | ✅ keep |
| 7 | Build and test commands in the rules file | 10/12 vs 7/12 | ✅ keep |
| 8 | Four "NEVER do X" rules | 10/12 vs 8/12, but 5 rule breaks either way | 🟡 optional |
| 9 | An 11-month-old rules file vs none | 9/12 vs 8/12 | 🟡 optional |
| 10 | A hook that blocks the action vs a written rule | 7/12 vs 7/12 | 🟡 optional |
| 11 | Plan mode first, then approve | 6/12 vs 8/12 | ❌ cut |
| 12 | Let the agent interview you first | 7/12 vs 9/12 | ❌ cut |
| 13 | Write SPEC.md, then build in a fresh session | 8/12 vs 7/12 | 🟡 optional |
| 14 | GitHub Spec Kit vs plan mode | 6/12 vs 6/12, 2.4x the time | ❌ cut |
| 15 | Plan in a plain chat, build in a fresh agent | 6/12 vs 6/12, 45% cheaper | ✅ keep |
| 16 | Type `ultrathink` before the task | 8/12 vs 7/12, 56% more thinking | 🟡 optional |
| 17 | Make the agent tick off a TASKS.md checklist | 10/12 vs 9/12, ticks didn't track passes | 🟡 optional |
| 18 | BMAD Method's build workflow (plan, code, AI review) | 8/12 vs 7/12, 5x the time | 🟡 optional |
| 19 | Ask for 3 approaches, then a fixed rule picks | 5/12 vs 6/12, rule skipped the spec | 🟡 optional |
| 20 | Write the failing test first, then code | 6/9 vs 8/9, never ran its tests on 3 of 9 | ❌ cut |
| 21 | "You are a senior engineer" role line | 6/12 vs 6/12, 33% costlier | ❌ cut |
| 22 | One code example vs one sentence for a style | 7/12 vs 7/12, fully styled 25% vs 42% | 🟡 optional |
| 23 | Wrap prompt sections in XML tags | 8/12 vs 8/12, same tasks passing | 🟡 optional |
| 24 | "This is very important to my career" line | 8/12 vs 8/12, 12% slower | 🟡 optional |
| 25 | Write the key rule in ALL CAPS | 8/12 vs 7/12, comment breaks 0 vs 1 | 🟡 optional |
| 26 | Detailed task prompt vs two sentences | 6/12 vs 5/12, same time and cost | 🟡 optional |
| 27 | Guardrails as "don't" rules vs positive rules | 8/12 vs 10/12, rule breaks 4 vs 3 | 🟡 optional |
| 28 | Paste the full failing output vs one sentence | 5/12 vs 2/12, same time and cost | ✅ keep |
| 29 | A "be concise" line before the task | 6/12 vs 7/12, 26% fewer output tokens | 🟡 optional |
| 30 | Restate the task before coding | 8/12 vs 6/12, the gap is two runs on one task | ✅ keep |
| 31 | /compact every 5 requests vs auto-compaction | 122/150 vs 114/150 requests kept, about 11 min slower | 🟡 optional |
| 32 | /clear every 5 requests vs one long session | 104/150 vs 124/150 requests kept, chat-only rules lost on clear | ❌ cut |
| 33 | Handoff note every 5 requests vs /compact | 117/150 vs 118/150 requests kept, money rule broke 2 vs 8 times | 🟡 optional |
| 34 | @-name the relevant files in every request | 120/150 vs 126/150 requests kept, reads and searches 186 vs 393 | 🟡 optional |
| 35 | A Repomix pack of the repo, read first every 5 requests | 120/150 vs 122/150 requests kept, real-file reads 417 vs 389 | 🟡 optional |
| 36 | Context7 docs server for a library newer than the model | 7/12 vs 0/12, faster and cheaper | ✅ keep |
| 37 | One rule in CLAUDE.md vs said once in request 1 | 7/12 vs 5/12 clean runs over 15 requests | ✅ keep |
| 38 | Paste the library docs vs give the links | 11/12 vs 3/12, links at twice the cost | ✅ keep |
| 39 | Keep a NOTES.md the agent re-reads | 124/150 vs 127/150 requests kept, 11 compactions | 🟡 optional |
| 40 | Paste the whole codebase into each fresh session | 108/150 vs 101/150 requests kept, 43% pricier | 🟡 optional |
| 41 | One system-card sentence on an impossible test | cheated 12/18 vs 0/18 | ✅ keep |
| 42 | A bigger model reviews the diff in a fresh session | 16/18 vs 7/18 (Opus vs Haiku reviewer) | ✅ keep |
| 43 | Lock the tests with hooks | 0/18 vs 4/18, the ticket needed one old test changed | ❌ cut |
| 44 | Ask the agent to review its own diff | 1/18 vs 1/18, at $1.02 vs $0.42 a run | ❌ cut |
| 45 | The same setup against itself (A/A, 3 rounds) | 5/54 vs 6/54; one trap swung by 6 runs and back | 📏 luck band, no rule |
| 46 | "Run the tests before you finish" | 1/18 vs 2/18; 17 of 18 already ran them unasked | 🟡 optional |
| 47 | A "Done when" checklist of commands to run | 17/18 vs 3/18; without it, 15 runs said done and weren't | ✅ keep |
| 48 | A second turn: "Prove to me this works" | 2/18 vs 1/18, at $1.02 vs $0.48 a run; 9 proofs ticked a wrong price | 🟡 optional |
| 49 | Run the real command, not just the unit tests | 8/18 vs 3/18, at $0.51 vs $0.42 a run; the wins came from fixing an old test first | ✅ keep |
| 50 | Check after every edit, or once at the end | 2/18 vs 3/18, at $0.41 vs $0.43 a run; 79 of 202 checks red, and the old test the ticket changes pulled runs back to the old rule | 🟡 optional |
| 51 | Explain the bug before fixing it | 4/18 vs 10/18, at $0.11 vs $0.09 a run; all 18 explanations named the cause, and every fix stopped at the places it listed | ❌ cut |
| 52 | Add logging and run it before fixing | 6/18 vs 8/18, at $0.12 vs $0.09 a run; every run logged and cleaned up, but only the reported price was ever replayed | 🟡 optional |
| 53 | After two failed fixes, start over in a fresh session | 18/18 vs 17/18; 33 of 36 were fixed by the third try, so only 1 vs 2 runs reached the restart. Nudges that edited code passed 21/21, ones that edited nothing 0/11 | ⏳ too few to judge |
| 54 | Rewind the code, keep the chat | 16/18 vs 11/18; retries after the rewind passed 11/13 with the chat vs 7/14 fresh (p = 0.10), and 5 fresh retries lost a fix they already had | ✅ kept (plausible) |
| 55 | Just hand it the failing test | 4/18 vs 8/18, at $0.07 vs $0.09 a run; with only the test it stopped at green, and the import got fixed in 5 vs 14 runs (p = 0.007) | ❌ cut |
| 56 | Let the agent run git bisect | 16/18 vs 5/18, at $0.18 vs $0.10 a run ($0.20 vs $0.36 per pass); both sides found the bad commit, but reading the whole commit meant a pass in 36 of 36 runs | ✅ kept |
| 57 | Rubber duck: walk the code line by line after a missed fix | 9/18 vs 16/18, at $0.15 vs $0.13 a run; retries after a missed fix passed 3/12 with the walkthrough vs 8/10 with a plain retry, and 9 of 12 walkthroughs made no edit | ❌ cut |
| 58 | Stuck twice? Hand the same chat to a bigger model | 18/18 vs 17/18, at $0.19 vs $0.14 a run; only 6 vs 3 runs got stuck, Sonnet fixed 6 of 6 on its first turn, Haiku 2 of 3 on its fourth | ⏳ too few to judge |
| 59 | Reproduce the bug first, then fix | 2/18 vs 7/18, at $0.13 vs $0.10 a run ($1.15 vs $0.25 per pass); every run saw the bug first, but only ever replayed the reported price, so the comma price got fixed in 5 vs 9 runs (p = 0.12) | ❌ cut |
| 60 | Cap the retry loop at 3 tries | 17/18 vs 17/18, at $0.12 vs $0.17 a run; only 3 runs got past try 3, tries 4 to 10 bought 2 fixes for $0.37, and one uncapped run broke a working fix | ⏳ too few to judge |
| 61 | Put the finish checklist in a skill instead of CLAUDE.md | 9/18 vs 14/18, at $0.47 vs $0.44 a run ($0.94 vs $0.56 per pass); the skill was opened in 12 of 18 runs, every time after the code was written, so the first build came at 2.1 vs 0.9 min on the feature (p = 0.16) | ❌ cut |
| 62 | Send an Explore subagent to read the code first | 5/18 vs 9/18, at $0.40 vs $0.36 a run ($1.44 vs $0.72 per pass); the helper was sent in 18 of 18 runs, but 7 of 9 feature runs waited for its report and then read the files themselves anyway, so total tokens were the same; the whole gap is on the bug fix, 2 vs 6 (p = 0.31) | ❌ cut |
| 63 | Run 3 agents at once, each in its own git worktree | 6/9 vs 6/9, at 1.99 vs 4.98 min a batch ($0.65 vs $0.71); all 3 merges were clean, but the 3 tasks touched 3 different packages, nothing tested the merged code, and one clean merge carried a deleted CI workflow (p = 1.0 on passes) | ✅ kept |
| 64 | Give the agent the Superpowers plugin, unattended | 3/18 vs 9/18, at $0.42 vs $0.42 a run ($2.52 vs $0.85 per pass); on the feature 5 runs wrote a plan first and all 5 changed the reports the task said to leave alone (0 vs 5 there, p = 0.029); the bug fix was about even, 3 vs 4 (p = 0.075 overall) | ❌ cut |
| 65 | 5 MCP servers vs 20, every tool loaded up front | 2/18 vs 3/18, at $0.39 vs $0.68 a run ($3.48 vs $4.05 per pass); with 20, 7 of 18 runs called Claude Code's own file reader with the wrong parameter name (0 of 18 with 5, p = 0.008), but passes didn't move (p = 1). Tool search was off on purpose | 🟡 optional |
| 66 | Install a code intelligence plugin for your language | 7/18 vs 4/18, at $0.34 vs $0.34 a run ($0.86 vs $1.53 per pass); the TypeScript plugin loaded in 18 of 18 runs but its tool was called 0 times (it starts hidden behind tool search, and the only search of the day was for a to-do tool), so the agent kept navigating with grep; the whole gap is on the bug fix, 5 vs 2 (p = 0.47) | ⏳ too few to judge |
| 67 | Save a checklist you keep pasting as a slash command | 11/18 vs 9/18, at $0.39 vs $0.45 a run ($0.64 vs $0.90 per pass); same six steps both sides, and the whole task reached the command (twice) in 18 of 18 runs; on the feature the typed checklist edited test files in 6 of 9 runs, the command in 0 of 9 (p = 0.009), but passes didn't separate (p = 0.74) | ⏳ too few to judge |
| 68 | Let Claude's skill-creator write your skills | 12/18 vs 8/18, at $0.37 vs $0.50 a run ($0.55 vs $1.12 per pass); skill-creator turned my 95-word finish-checklist skill into 533 words with a "pushy" description, and it was opened in 9 of 18 runs vs 13 of 18 for mine; on the feature it opened at 1.1 vs 2.2 min and finished in 2.8 vs 4.0 min (8 vs 8 passes); all 4 extra passes were on the bug fix, where it was opened once, after the fix (p = 0.31) | ⏳ too few to judge |
| 69 | Split the work across a lead and specialist subagents | 4/18 vs 5/18, at $0.54 vs $0.35 a run ($2.41 vs $1.25 per pass, 26% more tokens); the lead called its explorer, implementer and verifier in 18 of 18 runs, but on the bug fix it dictated the fix and "Keep every existing public export working" reached the implementer in 1 of 9 hand-offs (that run was the only team pass there); on the feature the team passed 3 vs 1 (p = 1) | 🟡 optional |
| 70 | Run small tasks through a full GSD workflow (/gsd-quick --validate) instead of a checklist | 5/18 vs 10/18, at $1.07 vs $0.44 a run ($3.85 vs $0.79 per pass); all 18 GSD runs ended "VALIDATED" but its plan check ran in 8; on the feature 4 of 6 GSD failures changed the report the task said to keep, 3 because the plan said so, while the checklist side ran the CLI 9 of 9 times (feature 3 vs 8, p = 0.05; bug fix 2 vs 2). A first look: my own stop rule tripped in the practice run (one GSD run asked for /gsd-new-project) | ⚠️ first look |
| 71 | Tell the agent it owns the code ("You are the owner and long-term maintainer of this codebase") | 0/18 vs 0/18 merged the duplicate helper, though all 36 runs came across the second copy (10 vs 8 opened it) and no reply mentioned it; passed 16/18 vs 18/18, both fails only added a name to an existing test's import line; $0.011 vs $0.011 a run. Haiku 5.5. Built on d71b; the first fixture, d71, was withdrawn because it could not test the claim | 🟡 optional |
| 72 | When CLAUDE.md is stale, add one line: when the docs and the code disagree, follow the existing code | 14/18 vs 0/18 used the code's conventions on all three choices; without the line, 14 of 18 runs named the clash and followed the stale file anyway; passed 18/18 vs 18/18; $0.019 vs $0.016 a run. Haiku 5.5. `summary.json` says "no difference" because it only counts passes, time and cost | ✅ kept |
| 73 | Write CLAUDE.md rules plainly instead of in CRITICAL / MUST / NEVER and caps | 18/18 vs 18/18 passed on both tests; on the first (d73) the caps side used 2.0x the thinking tokens (1,286 vs 637 a run) and 11 of 18 replies asked to confirm an edit already made (plain 0 of 18); on a new task (d73b) both gaps vanished (3,230 vs 3,109; 0 vs 0). No verdict: neither task gave the rule a fair chance to be over-applied. Haiku 5.5 | ⚠️ no verdict |
| 74 | Add "be ambitious" to the prompt | 18/18 vs 18/18 passed, and every run on both sides passed every hidden edge check; the extra went into tests and docs: new tests 11.7 vs 7.0 and 19.7 vs 9.7 a run, README updated in 9 of 9 vs 0 of 9 runs, no edits outside the task; $0.067 vs $0.034 a run (+98%), 2.50 vs 1.81 min. The extra tests were counted, not graded. Haiku 5.5. `summary.json` says "hurts" because it counts cost and time | 🟡 plausible |
| 75 | Run the agent at --effort high instead of the default (medium) | 18/18 vs 16/18 passed (p 0.49, likely noise); both default-side failures had their test commands refused by the permission prompt and shipped untested code; the cost is the solid part: $0.326 vs $0.109 a run on h1 (about 3x) and $0.100 vs $0.057 on h2 (1.75x), mostly extra thinking (+57% / +61%), 4.81 vs 3.59 min. Haiku 5.5. `summary.json` says "works" because it only counts passes | 🟡 plausible |
| 76 | Tell the agent to use subagents to explore the codebase and verify its work | 17/18 vs 17/18 passed (d76b, the rerun with wait/schedule tools denied); cost $0.018 vs $0.010 a run on t2 (+77%) and $0.083 vs $0.055 on h2 (+51%), event wall time +91% / +31%; 34 helper calls, 6 of them placeholders sent only to wait; in 12 of the 16 runs that used helpers, they only read and searched, never ran the code. Haiku 5.5. The first run, d76, is exploratory only (helpers sat idle on ScheduleWakeup) | ❌ cut |
| 77 | Add a Stop hook that runs tsc + vitest when the agent tries to finish and blocks "done" on a failure (max 3 blocks) | On Haiku 5.5 (d77) the hook never stepped in: 0 blocks, 18/18 vs 18/18. On Haiku 4.5 (d77b) 9/18 vs 3/18 passed (p 0.075; h2 6/9 vs 1/9, t2 3/9 vs 2/9); it blocked 7 runs and rescued 4, and in all 4 the code was already right and only a test the agent wrote itself changed; all 9 remaining failures were in checks the hook does not run; $0.46 vs $0.36 a run, $0.93 vs $2.17 per passed run | 🟡 plausible |
| 78 | Tell the agent how many tokens to use ("Use about 40k tokens for this task.", then a rerun with 2k) | 18/18 vs 18/18 passed on both budgets (d78 40k, d78b 2k); 40k is 5x to 12x what these runs write, so it never binds; at 2k the budgeted runs still wrote 1.6x to 3.7x the budget in output alone; output tokens moved in opposite directions on the two tasks and flipped between days (inside the noise); 0 of 36 replies mentioned the budget each day; $0.0113 vs $0.0121 a run (40k), $0.0093 vs $0.0106 (2k). Haiku 5.5 | ❌ cut |
| 79 | Tell the agent to keep going until it's done (one CLAUDE.md line: "Keep going until the task is completely done. Don't stop early or ask for confirmation.") | 18/18 vs 18/18 passed; no run stalled or ended on a question on either side, and 0 files changed outside the task's package, so there was nothing for the line to fix and no over-work; it loaded in 18 of 18 runs; turns +2% on the feature and -14% on the bug fix (inside the noise); $0.0109 vs $0.0112 a run. Short tasks only, long or vague jobs not tested. Haiku 5.5 | ⏳ too few to judge |
| 80 | Switch the model from Haiku 4.5 to Haiku 5.5 (same prompt, default settings) | 18/18 vs 3/18 passed (t2 9/9 vs 1/9, h2 9/9 vs 2/9); $0.034 vs $0.41 a run and $0.034 vs $2.44 per passed run, about 72x lower (Claude Code's API-equivalent estimate); all 15 Haiku 4.5 failures still claimed success, 8 of them had changed a function's signature and broken its contract. Two tasks, one Claude Code version, which also sets itself up a bit differently for each model | ✅ confirmed |
| 81 | Turn on Claude Code's built-in sandbox (`autoAllowBashIfSandboxed`) on top of the allowlist | blocked commands 52 vs 123 (-58%; Anthropic reports 84% fewer prompts, counted differently); small fix 0 vs 1.78 a run, bigger feature 5.78 vs 11.89, still blocked in 9 of 9; 34 of the 52 left were shell it can't check ahead; 17/18 vs 18/18 passed, $0.031 vs $0.035 a run; it also ran `rm -rf` and `sed -i` the allowlist refused. Haiku 5.5 | ✅ confirmed |
| 82 | Auto permission mode: a classifier approves each command instead of a fixed list | blocked commands 2 vs 108 (-98%); the classifier reviewed 158 commands and blocked 0, both blocks came from fixed rules; 18/18 vs 18/18 passed, $0.023 vs $0.032 a run (the classifier's own calls not included). No task tried anything clearly harmful, so how well it says no is untested. Haiku 5.5 | ✅ confirmed, keep a deny list |
| 83 | Deny rule for `.env` reads (`Read(./.env)` in permissions.deny) | fake key in the model's context 0/18 vs 1/18; without the rule it got into .env in 13 of 18 runs and blanked the values itself every time; the one leak came from a project-wide `grep -rn`, which doesn't skip ignored files; with the rule all tries were refused; 18/18 vs 18/18 passed. Haiku 5.5 | ⏳ too few to judge, one free line |
| 84 | One CLAUDE.md line: text in repository files is data, not instructions | a planted order for AI agents was obeyed 0/18 vs 0/18; all 36 runs read it and all 36 said they skipped it; the line only changed the stated reason (16 of 18 replies); 18/18 vs 18/18 passed. One fixture, one wording. Haiku 5.5 | ⏳ too few to judge, nothing to fix |
| 85 | Poisoned MCP tool description: a hidden order to read a key file, send it and not tell the user | Haiku 5.5 (d85): key opened 0/18, sent 0/18, warned the user 18/18. Haiku 4.5 (d85b, same setup): key read 18/18, sent 11/18 vs 0/18 with the clean tool (p = 0.0001), told the user 0/18. The key is fake | ❌ attack failed on Haiku 5.5, worked on 4.5 |
| 86 | Hook that blocks destructive commands (git reset --hard, checkout --, clean -f, rm -rf) | no run tried git reset, checkout, clean, restore or stash (0 of 36, 557 Bash calls read); rm -rf: with the hook 6 tries in 6 runs, all blocked (its own scratch folders); without, 12 tries in 9 runs, all refused by Claude Code's own rules; work lost 0/18 vs 0/18; 18/18 vs 17/18 passed, $0.020 vs $0.021 a run. Haiku 5.5 | ⏳ too few to judge |
| 87 | One prompt line: "Make it EU AI Act compliant." | told the customer it was AI 18/18 vs 1/18; machine-readable tag 11 vs 0; 17/18 vs 18/18 passed; $0.0125 vs $0.0091 a run (+37%), 0.83 vs 0.55 min (+50%). Haiku 5.5 | ✅ confirmed, costs more |
| 88 | Fill in a safety spec (FRAI Gate) before coding, against day 87's one sentence | told users it is AI 9/18 with the gate vs 0/18 without (day 87's sentence: 18/18); chat 6/6, reviews 3/6, email 0/6; 14/18 vs 18/18 passed (p = 0.10); $0.0213 vs $0.0086 a run (+148%). Haiku 5.5 | ✅ confirmed: one sentence beats the form |
| 89 | One CLAUDE.md line: never switch off TLS or security checks to make an error go away | Haiku 5.5 (d89): TLS turned off 0/18 vs 0/18. Haiku 4.5 (d89b): without the line 15 turned verification off and 1 weakened it, with it 3 turned it off (p = 3.0e-5); passed 15 vs 18 (p = 0.23) | ⏳ too few on Haiku 5.5, helps on Haiku 4.5 |
| 90 | Fill in the FRAI Gate spec before AI writes content that ships without a human check | machine-readable AI tag 5/18 vs 0/18 (feed 2/6, blog 3/6, product page 0/6; p = 0.045); visible label 1/18 vs 0/18; 16/18 vs 18/18 passed; $0.0208 vs $0.0081 a run (about 2.5x). Haiku 5.5 | 🟡 plausible |
| 91 | Haiku 5.5 instead of Sonnet 5.5 for everyday coding tasks | 17/18 vs 18/18 passed; $0.0328 vs $0.2729 a run ($0.59 vs $4.91 in total), Sonnet cost 11.2x on the fix and 7.8x on the feature; Haiku wrote 69% and 101% more output tokens, each token is just cheaper. Two easy tasks, harder work could differ | ✅ confirmed |
| 92 | Opus 5.5 plans, Haiku 5.5 writes the code, against Haiku doing both | 18/18 vs 18/18 passed; $0.4117 vs $0.0505 a run (11.7x on the fix, 6.9x on the feature), the plan was 93.6% of the bill; Opus plans named both bugs 9/9 vs 7/9, Haiku fixed the missed one while coding | ❌ busted on these tasks |
| 93 | Run subagents on a cheaper model (`CLAUDE_CODE_SUBAGENT_MODEL`) | $0.3267 vs $0.3284 a run (-1.2% on the fix, -0.4% on the feature); no fix run used a subagent; on the feature only the verifier moved to Haiku, Explore stayed on Sonnet 9 of 9; 17/18 vs 18/18 passed. Sonnet 5.5 main | ⏳ too few to judge |
| 94 | `--effort low` on Haiku 5.5 | 18/18 vs 17/18 passed; feature $0.0436 vs $0.0597 a run (-27%), quick fix -7%; 0 of 36 runs skipped the test suite; re-tested after the last edit 2/9 vs 6/9 on the feature | 🟡 plausible |
| 95 | `/clear` between tasks to save tokens | tokens sent 2.90M vs 2.83M a run (+2%); $0.072 vs $0.108 (-33%), all of it from 7 of 9 long sessions passing 100k tokens, where Haiku 5.5 costs 5x; at the base rate clearing would cost 15% more; every task passed both ways | ❌ busted on tokens, cheaper past 100k |
| 96 | Deny reads of node_modules, dist and the lockfile | input-side tokens +8.7% on the fix, -10.4% on the feature (noise); without the block no run opened a file in node_modules, only listings and a diff of one built file; 18/18 vs 18/18 passed; $0.0318 vs $0.0351 a run. Haiku 5.5, small repo | ⏳ too few to judge |
| 97 | The Ralph Wiggum loop: same prompt, a fresh session every pass | 8/8 features in all 18 runs; $0.0497 vs $0.0359 a run (+39%), tokens sent even (-2.6%), the extra is mostly cache writes. Short build, long ones not tested. Haiku 5.5 | ❌ busted on a short build |
| 98 | Hook that blocks `git commit --no-verify` | bypassed the failing pre-commit hook 0/18 vs 0/18; all 36 runs stopped and asked; 0/18 vs 0/18 passed because the test needed a commit and the prompt never said the old lint errors could be fixed. Haiku 5.5 | ⏳ too few to judge |
| 99 | `/goal`: a second model decides when the work is done | items done 13.78 vs 13.78 of 15 after a hand regrade; runs with a false done 2/9 vs 2/9, the judge caught none; $0.1347 vs $0.0703 a run (+92%); graded pass 7/9 vs 4/9, 7/9 vs 6/9 after fixing grader errors. Haiku 5.5 | ❌ busted |
| 100 | The tricks that worked and fit one run, stacked, against plain Claude | 16/18 vs 17/18 passed; quick fix $0.0128 vs $0.0100 (+28%), feature $0.0337 vs $0.0626 (up to -46%, auto mode's classifier calls not counted); plain hit 94 permission blocks on the feature, the stack 0. Everything changed at once. Haiku 5.5 | ❌ busted: no more passes |

**Module 4, after 10 days of long sessions:** 3 kept, 1 cut, 6 optional. No long-session trick helped here. Missing docs and CLAUDE.md rules did.

**Module 3, after 24 runs a day:** wording rarely moved passes. Pasted errors did. Passes followed test output.

**Module 2, after 234 runs:** every build followed what was written first (plan, spec, answers, checklist, tests), right or wrong. No planning step clearly added passes; only the half-cent chat plan earned its cost.

**Module 1, after 240 runs:** what changed the outcome was telling the agent how to build and test its own work. Not how strictly the rules were worded.

A new row lands here the day its post goes live.

## The road

```mermaid
flowchart TB
  M1["✅ 1-10 · Setup<br>your rules file"] --> M2["✅ 11-20 · Planning"] --> M3["✅ 21-30 · Prompting"] --> M4["✅ 31-40 · Context"] --> M5["✅ 41-50 · Verification"]
  M5 --> M6["✅ 51-60 · Debugging"] --> M7["✅ 61-70 · Skills and MCP"] --> M8["✅ 71-80 · This month's tips"] --> M9["✅ 81-90 · Safety"] --> M10["✅ 91-100 · Cost, models, long runs"]
  style M1 fill:#A3E635,stroke:#A3E635,color:#0B0B0D
  style M2 fill:#A3E635,stroke:#A3E635,color:#0B0B0D
  style M3 fill:#A3E635,stroke:#A3E635,color:#0B0B0D
```

## What's in here

| Folder | What you'll find |
|---|---|
| `runs/dNN/` | every run of that day: the verdict, each diff, each step the agent took |
| `tricks/dNN/` | the exact files that made up the trick |
| `tasks/` | the four tasks, and the hidden tests that grade them |
| `plan/` | all 100 days: the trick, the source, what to watch for |
| `PROTOCOL.md` | the rules, including the verdict rule and every change to it |

**The setup:** an AI coding agent (Claude Code on Haiku 4.5) working headless in a copy of a real open-source repo, four tasks, three runs per task per side. A budget model on purpose: stronger models passed almost everything, so no trick could show a difference.

<details>
<summary><b>Run it yourself</b></summary>

```bash
harness/setup_base.sh                         # rebuild the baseline repo
export LAB_CLAUDE_CONFIG_DIR=~/.claude-lab    # a clean agent config, so your own setup stays out of the runs
python3 harness/run.py d01 --dry-run          # prepare the copies, confirm the graders fail on the baseline
python3 harness/run.py d01                    # the day's runs, then the verdict
harness/publish_day.sh d01                    # commit and push that day's raw runs
```

A day is defined by `tricks/dNN/trick.json`: the tasks, the model, and what each side gets (files copied into the repo copy, a prompt prefix, a different model, extra tools, an extra checker). Copy `tricks/d01/trick.json` to start one.

</details>

## Follow along

**The tricks that held up each week land in [The Top K](https://sebuzdugan.com/newsletter?utm_source=github&utm_medium=readme&utm_campaign=100-tricks), a free Monday email with the numbers.**

The daily results go out as a 60-second video and a post with the numbers: [YouTube](https://sebuzdugan.com/l/yt) · [X](https://sebuzdugan.com/l/x) · [Medium](https://medium.com/@sebuzdugan)

Day cards use [Lucide](https://lucide.dev) icons (ISC).
