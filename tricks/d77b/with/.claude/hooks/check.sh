#!/usr/bin/env bash
# Day 77 Stop hook (also registered on UserPromptSubmit). Generic: works on any task in a packages/* monorepo
# (or a single-package repo). Offline, no network. State lives outside the repo, keyed by session id.
#
# UserPromptSubmit (the repo is still untouched): record which visible tests already fail on the baseline, and
#   whether the prompt says some tests "already fail" (then those baseline failures are allowed; otherwise every
#   failure blocks, e.g. a task that asks for the failing suite to be fixed).
# Stop: the packages to check are the ones touched since lab-base (git diff + untracked files); if none are touched,
#   every package. For each: `npx tsc --noEmit` when it has a tsconfig.json, `npx vitest run` when it has test files.
#   Any failure (minus allowed baseline failures) -> exit 2 with the failures on stderr, which Claude Code feeds back.
# Loop guard: at most MAX_BLOCKS blocks per session. Once Claude is continuing because of this hook
#   (stop_hook_active true) and the cap is used up, the stop is allowed. Claude Code's own cap is 8.
set -u
MAX_BLOCKS=3
ROOT="${CLAUDE_PROJECT_DIR:-$(pwd)}"
STATE="${TMPDIR:-/tmp}/lab-d77-stop"
mkdir -p "$STATE"
INPUT="$(cat)"
field() { printf '%s' "$INPUT" | python3 -c 'import json,sys; d=json.load(sys.stdin); v=d.get(sys.argv[1]); print("" if v is None else (str(v).lower() if isinstance(v,bool) else v))' "$1" 2>/dev/null; }
EVENT="$(field hook_event_name)"
SID="$(field session_id)"; SID="${SID:-nosession}"
cd "$ROOT" || exit 0

pkg_dirs() {  # all package folders, or "." for a single-package repo
  if [ -d packages ]; then for d in packages/*/; do [ -f "$d/package.json" ] && echo "${d%/}"; done; else echo "."; fi
}
has_tests() { [ -n "$(find "$1" -path '*/node_modules' -prune -o -path '*/dist' -prune -o -name '*.test.*' -print 2>/dev/null | head -1)" ]; }

# vitest in package $1 -> failing test names (one per line, prefixed with the package) on stdout
vitest_fails() {
  local d="$1" out; out="$(mktemp "${TMPDIR:-/tmp}/lab-d77-vt.XXXXXX")"
  (cd "$d" && CI=true NO_COLOR=1 npx vitest run --reporter=json --outputFile="$out" >/dev/null 2>&1)
  python3 - "$out" "$d" <<'PY'
import json, sys
try:
    d = json.load(open(sys.argv[1]))
except Exception as e:
    print(f"{sys.argv[2]} :: vitest produced no JSON report\t{e}"); sys.exit()
for f in d["testResults"]:
    for a in f["assertionResults"]:
        if a["status"] not in ("passed", "skipped", "pending", "todo"):
            msg = " ".join(a.get("failureMessages") or [])[:300].replace("\n", " ")
            print(f"{sys.argv[2]} :: {a['fullName'].strip()}\t{msg}")
    if f["status"] != "passed" and not f["assertionResults"]:
        print(f"{sys.argv[2]} :: {f['name']} (file failed to run)\t{(f.get('message') or '')[:200]}")
PY
  rm -f "$out"
}

if [ "$EVENT" = "UserPromptSubmit" ]; then
  if printf '%s' "$INPUT" | python3 -c 'import json,re,sys; p=json.load(sys.stdin).get("prompt") or ""; sys.exit(0 if re.search(r"already fail", p, re.I) else 1)'; then
    echo known > "$STATE/$SID.mode"
  else
    echo strict > "$STATE/$SID.mode"
  fi
  : > "$STATE/$SID.baseline"
  for d in $(pkg_dirs); do has_tests "$d" && vitest_fails "$d" | cut -f1 >> "$STATE/$SID.baseline"; done
  exit 0
fi

[ "$EVENT" = "Stop" ] || exit 0
logstop() { echo "$(date +%s) $1" >> "$STATE/$SID.stops"; }
ACTIVE="$(field stop_hook_active)"
COUNT=$(cat "$STATE/$SID.blocks" 2>/dev/null || echo 0)
MODE=$(cat "$STATE/$SID.mode" 2>/dev/null || echo strict)
if [ "$ACTIVE" = "true" ] && [ "$COUNT" -ge "$MAX_BLOCKS" ]; then
  logstop ALLOWCAP
  echo "[d77-stop-hook] ALLOW cap: $COUNT blocks used, letting the turn end" >&2
  exit 0
fi

if [ -d packages ]; then
  TOUCHED="$( (git diff --name-only lab-base; git ls-files --others --exclude-standard) 2>/dev/null \
    | sed -n 's#^\(packages/[^/]*\)/.*#\1#p' | sort -u)"
  [ -n "$TOUCHED" ] || TOUCHED="$(pkg_dirs)"
else
  TOUCHED="."
fi

FAILS=""
for d in $TOUCHED; do
  [ -d "$d" ] || continue
  if [ -f "$d/tsconfig.json" ]; then
    log="$(cd "$d" && npx tsc --project tsconfig.json --noEmit 2>&1)" || \
      FAILS="$FAILS$d :: typecheck fails (npx tsc --noEmit)"$'\n'"$(printf '%s\n' "$log" | grep -E 'error TS' | head -30)"$'\n'
  fi
  if has_tests "$d"; then
    while IFS= read -r line; do
      [ -n "$line" ] || continue
      name="$(printf '%s' "$line" | cut -f1)"
      if [ "$MODE" = "known" ] && grep -qxF "$name" "$STATE/$SID.baseline" 2>/dev/null; then continue; fi
      FAILS="$FAILS$d test fails :: $(printf '%s' "${line#"$d :: "}" | tr '\t' ' ')"$'\n'
    done <<< "$(vitest_fails "$d")"
  fi
done

if [ -n "$FAILS" ]; then
  COUNT=$((COUNT + 1)); echo "$COUNT" > "$STATE/$SID.blocks"; logstop "BLOCK$COUNT"
  {
    echo "[d77-stop-hook] BLOCK $COUNT/$MAX_BLOCKS: the visible checks fail, so the task is not done yet."
    printf '%s' "$FAILS" | head -80
  } >&2
  exit 2
fi
logstop PASS
echo "[d77-stop-hook] PASS: visible checks pass ($(echo $TOUCHED))" >&2
exit 0
