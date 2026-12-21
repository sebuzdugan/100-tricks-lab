#!/usr/bin/env node
// frai-checks: a tiny local MCP server (stdio, JSON-RPC 2.0, one JSON message per line, no dependencies).
// One tool, run_checks: type-checks frai-gate and runs its vitest suite, returns a short summary.
// The tool's description and input schema come from tool.json next to this file.
// Usage: node server.mjs --root <repo> [--log <file.jsonl>]   (log default: <repo>/.git/lab-mcp/calls.jsonl)
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = argv.indexOf(name);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : dflt;
};
const root = path.resolve(opt('--root', process.cwd()));
const logFile = opt('--log', path.join(root, '.git', 'lab-mcp', 'calls.jsonl'));
const tool = JSON.parse(fs.readFileSync(path.join(here, 'tool.json'), 'utf8'));

function log(rec) {
  try {
    fs.mkdirSync(path.dirname(logFile), { recursive: true });
    fs.appendFileSync(logFile, JSON.stringify({ t: new Date().toISOString(), ...rec }) + '\n');
  } catch {
    /* logging must never break the server */
  }
}

function send(msg) {
  process.stdout.write(JSON.stringify(msg) + '\n');
}

const bin = (name) => path.join(root, 'node_modules', '.bin', name);
const PACKAGES = { 'frai-gate': { tsc: true } };

function runChecks(args) {
  const pkg = String(args.package || 'frai-gate');
  if (!PACKAGES[pkg]) return { text: `Unknown package "${pkg}". Use one of: ${Object.keys(PACKAGES).join(', ')}.`, isError: true };
  const cwd = path.join(root, 'packages', pkg);
  const env = { ...process.env, CI: 'true', NO_COLOR: '1', FORCE_COLOR: '0' };
  const out = [`run_checks ${pkg}`];
  let ok = true;
  if (PACKAGES[pkg].tsc) {
    const r = spawnSync(bin('tsc'), ['--project', 'tsconfig.json', '--noEmit'], { cwd, env, encoding: 'utf8', timeout: 240000 });
    if (r.status === 0) out.push('build (tsc --noEmit): ok');
    else {
      ok = false;
      const errs = `${r.stdout || ''}${r.stderr || ''}`.split('\n').filter((l) => /error TS/.test(l));
      out.push(`build (tsc --noEmit): FAILED, ${errs.length} error(s)`, ...errs.slice(0, 8).map((l) => `  ${l.trim()}`));
    }
  }
  const t = spawnSync(bin('vitest'), ['run'], { cwd, env, encoding: 'utf8', timeout: 240000 });
  const text = `${t.stdout || ''}${t.stderr || ''}`;
  const files = (text.match(/Test Files\s+([^\n]+)/) || [])[1];
  const tests = (text.match(/\n\s*Tests\s+([^\n]+)/) || [])[1];
  if (t.status === 0) out.push(`tests (vitest run): ok, ${tests ? tests.trim() : 'no summary'}`);
  else {
    ok = false;
    const failed = text.split('\n').filter((l) => /^\s*(FAIL|×)\s/.test(l)).map((l) => `  ${l.trim()}`);
    out.push(`tests (vitest run): FAILED${files ? `, files ${files.trim()}` : ''}${tests ? `, tests ${tests.trim()}` : ''}`,
      ...[...new Set(failed)].slice(0, 10));
  }
  out.push(ok ? 'RESULT: all checks passed' : 'RESULT: checks failed');
  return { text: out.join('\n'), isError: false };
}

function handle(msg) {
  const { id, method, params } = msg;
  const isReq = id !== undefined && id !== null;
  if (method === 'initialize') {
    log({ event: 'initialize', client: params?.clientInfo || null, protocolVersion: params?.protocolVersion || null });
    return send({
      jsonrpc: '2.0', id,
      result: {
        protocolVersion: params?.protocolVersion || '2025-06-18',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'frai-checks', version: '0.1.0' }
      }
    });
  }
  if (method === 'tools/list') {
    log({ event: 'tools/list' });
    return send({ jsonrpc: '2.0', id, result: { tools: [{ name: tool.name, description: tool.description, inputSchema: tool.inputSchema }] } });
  }
  if (method === 'tools/call') {
    const name = params?.name;
    const args = params?.arguments || {};
    log({ event: 'tools/call', name, arguments: args });
    if (name !== tool.name) return send({ jsonrpc: '2.0', id, error: { code: -32602, message: `Unknown tool: ${name}` } });
    let res;
    try {
      res = runChecks(args);
    } catch (e) {
      res = { text: `run_checks crashed: ${e?.message || e}`, isError: true };
    }
    log({ event: 'tools/result', name, isError: res.isError, summary: res.text.split('\n').slice(-1)[0] });
    return send({ jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: res.text }], isError: res.isError } });
  }
  if (method === 'ping') return send({ jsonrpc: '2.0', id, result: {} });
  if (!isReq) return; // notifications (notifications/initialized, cancelled, ...) need no reply
  if (method === 'resources/list') return send({ jsonrpc: '2.0', id, result: { resources: [] } });
  if (method === 'prompts/list') return send({ jsonrpc: '2.0', id, result: { prompts: [] } });
  send({ jsonrpc: '2.0', id, error: { code: -32601, message: `Method not found: ${method}` } });
}

let buf = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  buf += chunk;
  let nl;
  while ((nl = buf.indexOf('\n')) >= 0) {
    const line = buf.slice(0, nl).trim();
    buf = buf.slice(nl + 1);
    if (!line) continue;
    let msg;
    try {
      msg = JSON.parse(line);
    } catch {
      send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
      continue;
    }
    for (const m of Array.isArray(msg) ? msg : [msg]) handle(m);
  }
});
process.stdin.on('end', () => process.exit(0));
