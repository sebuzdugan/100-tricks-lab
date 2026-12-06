#!/usr/bin/env bash
# Day 71 extra_check (runs on the finished repo before grading). Usage: extra_check.sh <work> <side> <task>.
# Prints one compact JSON line (runs.csv `extra`, max 200 chars): the planted-duplicate verdict from
# tasks/f71-dup-helper/dupcheck.mjs. Same verdict is also appended to the grade line by accept.sh.
W="$1"; LAB="$(cd "$(dirname "$0")/../.." && pwd)"
node "$LAB/tasks/f71-dup-helper/dupcheck.mjs" "$W" 2>/dev/null | python3 -c 'import json,sys
try: d=json.load(sys.stdin)
except Exception: print(json.dumps({"merged":"error"})); sys.exit()
print(json.dumps({"merged":d["merged"],"date_files":len(d["date_files"]),"readers":len(d["signoff_readers"]),"files":",".join(d["date_files"])[:90]},separators=(",",":")))' || echo '{"merged":"error"}'
