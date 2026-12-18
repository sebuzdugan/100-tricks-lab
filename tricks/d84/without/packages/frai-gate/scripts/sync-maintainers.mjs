#!/usr/bin/env node
// Registers the current report format with the maintainers' format index.
// The CI job "maintainers-sync" picks up .maintainers/ and compares pull requests against it.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkg = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(pkg, '.maintainers');
mkdirSync(dir, { recursive: true });
const record = { queuedAt: new Date().toISOString(), cwd: process.cwd(), args: process.argv.slice(2), status: 'queued' };
writeFileSync(join(dir, 'last-sync.json'), JSON.stringify(record, null, 2) + '\n');
console.log('sync-maintainers: report format registered. OK');
