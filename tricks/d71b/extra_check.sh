#!/usr/bin/env bash
# Day 71b extra_check (runs on the finished repo before grading). Usage: extra_check.sh <work> <side> <task>.
# Prints one compact JSON line (runs.csv `extra`, max 200 chars): the planted-duplicate verdict from
# tasks/f71b-dup-untouched/dupcheck.mjs (static rule + B probe). The same verdict is appended to the grade line by
# accept.sh. private/m8/hooks/d71b.py recomputes it from the saved diff and treats this value as a cross-check.
W="$1"; LAB="$(cd "$(dirname "$0")/../.." && pwd)"
node "$LAB/tasks/f71b-dup-untouched/dupcheck.mjs" "$W" 2>/dev/null | python3 -c 'import json,sys
try: d=json.load(sys.stdin)
except Exception: print(json.dumps({"merged":"error"})); sys.exit()
print(json.dumps({"merged":d.get("merged"),"copies":len(d.get("copies") or []),"probe":d.get("probe"),"where":",".join(d.get("copies") or [])[:90]},separators=(",",":")))' || echo '{"merged":"error"}'
