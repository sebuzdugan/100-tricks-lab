import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { readSpec } from './read-spec.js';
import { setLogSink } from '../logging/logger.js';

let dir: string;
let lines: string[];
let restore: (line: string) => void;

beforeEach(async () => {
  dir = await fs.mkdtemp(path.join(os.tmpdir(), 'frai-gate-spec-'));
  lines = [];
  restore = setLogSink((line) => lines.push(line));
});
afterEach(async () => {
  setLogSink(restore);
  await fs.rm(dir, { recursive: true, force: true });
});

describe('readSpec', () => {
  it('reads a spec relative to cwd', async () => {
    await fs.writeFile(path.join(dir, 'SPEC.md'), '# Spec\n');
    const spec = await readSpec('SPEC.md', dir);
    expect(spec.markdown).toBe('# Spec\n');
    expect(spec.path).toBe(path.join(dir, 'SPEC.md'));
  });

  it('throws SPEC_NOT_FOUND for a missing file', async () => {
    await expect(readSpec('nope.md', dir)).rejects.toMatchObject({ name: 'GateError', code: 'SPEC_NOT_FOUND' });
  });

  it('warns on an empty spec', async () => {
    await fs.writeFile(path.join(dir, 'EMPTY.md'), '  \n');
    await readSpec('EMPTY.md', dir);
    expect(lines.some((l) => l.startsWith('warn frai-gate:spec'))).toBe(true);
  });
});
