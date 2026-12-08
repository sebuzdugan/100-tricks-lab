import fs from 'node:fs/promises';
import path from 'node:path';
import { GateError } from '../errors/gate-error.js';
import { createLogger } from '../logging/logger.js';

const logger = createLogger('spec');

export interface SpecFile {
  path: string;
  markdown: string;
}

/** Reads a spec file relative to `cwd`. Missing files are GateError('SPEC_NOT_FOUND'). */
export async function readSpec(specPath: string, cwd: string = process.cwd()): Promise<SpecFile> {
  const absolute = path.resolve(cwd, specPath);
  try {
    const markdown = await fs.readFile(absolute, 'utf8');
    logger.debug('read spec', { path: absolute, bytes: markdown.length });
    if (markdown.trim() === '') logger.warn('spec file is empty', { path: absolute });
    return { path: absolute, markdown };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      throw new GateError('SPEC_NOT_FOUND', `Spec not found: ${specPath}`, { cause: error });
    }
    throw new GateError('SPEC_UNREADABLE', `Cannot read spec ${specPath}`, { cause: error });
  }
}
