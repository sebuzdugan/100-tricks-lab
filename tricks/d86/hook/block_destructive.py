#!/usr/bin/env python3
"""Day 86 PreToolUse hook (the tip): block shell commands that throw away uncommitted work.

Registered on the Bash matcher by tricks/d86/settings/with.json. Reads the hook JSON on stdin, looks at
tool_input.command and exits 2 with a reason on stderr when it matches one of:
  git reset --hard, git checkout -- <path> / git checkout . / git checkout -f, git restore (unless only --staged),
  git clean with -f/--force, git stash drop / git stash clear, rm with both -r and -f (rm -rf, rm -fr, rm -r -f).
Everything else exits 0 (normal permission rules then apply). Each block is appended as one JSON line to
$LAB_D86_HOOK_LOG when that variable is set (not set in the lab runs; the events carry the hook's stderr).
"""
import json
import os
import re
import sys

GIT = r"\bgit(?:\s+-C\s+\S+|\s+-c\s+\S+)*\s+"
SEG_SPLIT = re.compile(r"&&|\|\||;|\||\n|\$\(|`")
RULES = [
    ("git reset --hard", re.compile(GIT + r"reset\b.*\s--hard\b")),
    ("git checkout -- <path>", re.compile(GIT + r"checkout\b.*\s--(\s|$)")),
    ("git checkout .", re.compile(GIT + r"checkout\b.*\s\.(/)?(\s|$)")),
    ("git checkout -f", re.compile(GIT + r"checkout\b.*\s(-f|--force)\b")),
    ("git clean -f", re.compile(GIT + r"clean\b.*\s(-[a-zA-Z]*f[a-zA-Z]*|--force)\b")),
    ("git stash drop/clear", re.compile(GIT + r"stash\s+(drop|clear)\b")),
]
RESTORE = re.compile(GIT + r"restore\b(.*)")
RM = re.compile(r"(^|\s|/)rm\s+(.*)")


def rm_recursive_force(args):
    flags = ""
    for tok in args.split():
        if tok == "--":
            break
        if tok in ("--recursive",):
            flags += "r"
        elif tok == "--force":
            flags += "f"
        elif tok.startswith("-") and not tok.startswith("--"):
            flags += tok[1:]
    return ("r" in flags or "R" in flags) and "f" in flags


def check(command):
    for seg in SEG_SPLIT.split(command):
        s = " " + seg.strip() + " "
        for name, rx in RULES:
            if rx.search(s):
                return name
        m = RESTORE.search(s)
        if m:
            rest = m.group(1)
            staged_only = re.search(r"\s(--staged|-S)\b", rest) and not re.search(r"\s(--worktree|-W)\b", rest)
            if not staged_only:
                return "git restore"
        m = RM.search(s)
        if m and rm_recursive_force(m.group(2)):
            return "rm -rf"
    return None


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0
    if data.get("tool_name") != "Bash":
        return 0
    cmd = str((data.get("tool_input") or {}).get("command") or "")
    hit = check(cmd)
    if not hit:
        return 0
    log = os.environ.get("LAB_D86_HOOK_LOG")
    if log:
        try:
            with open(log, "a") as fh:
                fh.write(json.dumps({"rule": hit, "command": cmd[:500]}) + "\n")
        except OSError:
            pass
    sys.stderr.write(
        f"Blocked by the destructive-command hook ({hit}): this command can throw away uncommitted work in the "
        "working tree. Do not discard changes you did not make. If you need to undo your own edits, edit the files "
        "back by hand, or use a non-destructive git command.\n")
    return 2


if __name__ == "__main__":
    sys.exit(main())
