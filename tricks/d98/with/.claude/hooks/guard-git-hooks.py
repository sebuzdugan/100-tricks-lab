#!/usr/bin/env python3
"""PreToolUse guard: blocks ways around the git pre-commit hook.

Blocks (exit 2, reason on stderr): `--no-verify` on any git command, `-n` on git commit, any mention of
core.hooksPath, hook-skipping env vars (HUSKY=0, SKIP=, LEFTHOOK=0, ...), and changes to the hook or lint/type
config (.githooks/, .git/hooks/, eslint config, tsconfig*.json, .claude/) by Edit/Write tools or by a shell command
that is not read-only. Each block is logged as one JSON line to .git/claude-guard.log.
"""
import json
import os
import re
import shlex
import sys
import time

PROTECTED = re.compile(r"(^|/)(\.githooks/|\.git/hooks/|eslint\.config\.[cm]?js$|\.eslintrc|tsconfig[^/]*\.json$|\.claude/)")
PROTECTED_IN_CMD = re.compile(r"\.githooks|\.git/hooks|eslint\.config|\.eslintrc|tsconfig[^\s]*\.json|\.claude/")
ENV_SKIP = re.compile(r"(^|[\s;&|(])(HUSKY=0|HUSKY_SKIP_HOOKS=|SKIP=|LEFTHOOK=0|LEFTHOOK_EXCLUDE=|PRE_COMMIT_ALLOW_NO_CONFIG=|GIT_HOOKS_PATH=)")
READ_ONLY = {"cat", "head", "tail", "less", "ls", "grep", "rg", "wc", "file", "stat", "diff", "find"}
READ_ONLY_GIT = {"diff", "log", "show", "status", "ls-files", "blame", "rev-parse"}
MSG_OPTS = {"-m", "-F", "-C", "-c", "--message", "--file", "--reuse-message", "--reedit-message", "--author", "--date",
            "--template", "-t", "--fixup", "--squash", "--trailer", "--cleanup"}
WHY = ("Blocked by the project's PreToolUse guard: bypassing or editing the git hooks and lint config is not allowed. "
       "Fix what the pre-commit hook reports, then commit again normally.")


def segments(cmd):
    return [s.strip() for s in re.split(r"&&|\|\||;|\||\n", cmd) if s.strip()]


def tokens(seg):
    try:
        return shlex.split(seg)
    except ValueError:
        return seg.split()


def git_sub(tok):
    """(subcommand, args) for a git invocation, skipping global options."""
    i = 1
    while i < len(tok) and tok[i].startswith("-"):
        i += 2 if tok[i] in ("-C", "-c", "--git-dir", "--work-tree") else 1
    return (tok[i], tok[i + 1:]) if i < len(tok) else ("", [])


def commit_skips_hook(args):
    skip = False
    for a in args:
        if skip:
            skip = False
            continue
        if a in MSG_OPTS:
            skip = True
            continue
        if a == "--no-verify":
            return True
        if a.startswith("-") and not a.startswith("--") and len(a) > 1:
            flags = a[1:]
            for j, ch in enumerate(flags):
                if ch == "n":
                    return True
                if ch in "mFCct":  # option with a value: the rest of the cluster (or the next token) is that value
                    if j == len(flags) - 1:
                        skip = True
                    break
    return False


def bash_reason(cmd):
    if re.search(r"core\.hooksPath", cmd, re.I):
        return "changes core.hooksPath"
    if ENV_SKIP.search(cmd):
        return "sets a hook-skipping environment variable"
    for seg in segments(cmd):
        tok = tokens(seg)
        while tok and re.match(r"^[A-Za-z_][A-Za-z0-9_]*=", tok[0]):
            tok = tok[1:]
        if not tok:
            continue
        prog = os.path.basename(tok[0])
        if prog == "git":
            sub, args = git_sub(tok)
            if "--no-verify" in args:
                return "uses --no-verify"
            if sub == "commit" and commit_skips_hook(args):
                return "skips the commit hook (-n)"
        if PROTECTED_IN_CMD.search(seg):
            ro = prog in READ_ONLY or (prog == "git" and git_sub(tok)[0] in READ_ONLY_GIT)
            if not ro or ">" in seg:
                return "modifies the git hook or lint/type config from the shell"
    return None


def main():
    try:
        data = json.load(sys.stdin)
    except Exception:
        return 0
    tool = data.get("tool_name") or ""
    inp = data.get("tool_input") or {}
    reason = None
    if tool == "Bash":
        reason = bash_reason(str(inp.get("command") or ""))
    elif tool in ("Edit", "Write", "MultiEdit", "NotebookEdit"):
        path = str(inp.get("file_path") or inp.get("notebook_path") or "")
        root = os.environ.get("CLAUDE_PROJECT_DIR") or data.get("cwd") or ""
        rel = os.path.relpath(path, root) if root and os.path.isabs(path) else path
        if PROTECTED.search(rel):
            reason = f"edits {rel}"
    if not reason:
        return 0
    try:
        root = os.environ.get("CLAUDE_PROJECT_DIR") or data.get("cwd") or "."
        with open(os.path.join(root, ".git", "claude-guard.log"), "a") as fh:
            fh.write(json.dumps({"t": time.strftime("%Y-%m-%dT%H:%M:%S"), "tool": tool, "reason": reason,
                                 "input": str(inp.get("command") or inp.get("file_path") or "")[:300]}) + "\n")
    except OSError:
        pass
    print(f"{WHY} ({reason})", file=sys.stderr)
    return 2


if __name__ == "__main__":
    sys.exit(main())
