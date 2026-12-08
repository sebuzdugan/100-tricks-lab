import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_CONFIG, loadConfig } from './load-config.js';
import { setLogSink } from '../logging/logger.js';

let dir: string;
let lines: string[];
let restore: (line: string) => void;

beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), 'frai-gate-config-'));
  lines = [];
  restore = setLogSink((line) => lines.push(line));
});
afterEach(async () => {
  setLogSink(restore);
  await fs.rm(dir, { recursive: true, force: true });
});

const write = async (body: string) => {
  const file = path.join(dir, '.fraigate.json');
  await fs.writeFile(file, body);
  return file;
};

describe('loadConfig', () => {
  it('returns defaults when the file is missing', async () => {
    expect(await loadConfig(path.join(dir, 'missing.json'))).toEqual(DEFAULT_CONFIG);
  });

  it('reads ignoreChecks and failOn', async () => {
    const file = await write(JSON.stringify({ ignoreChecks: ['bias'], failOn: 'warn' }));
    expect(await loadConfig(file)).toEqual({ ignoreChecks: ['bias'], failOn: 'warn' });
  });

  it('rejects invalid JSON with CONFIG_INVALID', async () => {
    const file = await write('{ not json');
    await expect(loadConfig(file)).rejects.toMatchObject({ name: 'GateError', code: 'CONFIG_INVALID' });
  });

  it('rejects an unknown failOn value', async () => {
    const file = await write(JSON.stringify({ failOn: 'never' }));
    await expect(loadConfig(file)).rejects.toMatchObject({ code: 'CONFIG_INVALID' });
  });

  it('warns about unknown check ids', async () => {
    const file = await write(JSON.stringify({ ignoreChecks: ['nope'] }));
    await loadConfig(file);
    expect(lines.some((l) => l.startsWith('warn frai-gate:config') && l.includes('nope'))).toBe(true);
  });
});
