import fs from 'node:fs/promises';
import { GateError } from '../errors/gate-error.js';
import { createLogger } from '../logging/logger.js';
import { GATE_CHECKS, Severity } from '../gate/schema.js';

const logger = createLogger('config');

export interface GateConfig {
  /** Check ids to skip entirely (for example while a spec is being drafted). */
  ignoreChecks: string[];
  /** Lowest finding severity that makes `frai-gate check` exit non-zero. */
  failOn: Severity;
}

export const DEFAULT_CONFIG: GateConfig = { ignoreChecks: [], failOn: 'block' };

const KNOWN_CHECKS = new Set(GATE_CHECKS.map((c) => c.id));

/** Loads `.fraigate.json`. A missing file means defaults; a malformed one is a GateError('CONFIG_INVALID'). */
export async function loadConfig(filePath: string): Promise<GateConfig> {
  let raw: string;
  try {
    raw = await fs.readFile(filePath, 'utf8');
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      logger.debug('no config file, using defaults', { filePath });
      return { ...DEFAULT_CONFIG, ignoreChecks: [] };
    }
    throw new GateError('CONFIG_INVALID', `Cannot read ${filePath}`, { cause: error });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (error) {
    throw new GateError('CONFIG_INVALID', `${filePath} is not valid JSON`, { cause: error });
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new GateError('CONFIG_INVALID', `${filePath} must contain a JSON object`);
  }

  const input = parsed as Partial<Record<keyof GateConfig, unknown>>;
  const ignoreChecks = input.ignoreChecks ?? [];
  if (!Array.isArray(ignoreChecks) || ignoreChecks.some((id) => typeof id !== 'string')) {
    throw new GateError('CONFIG_INVALID', 'ignoreChecks must be an array of check ids');
  }
  for (const id of ignoreChecks as string[]) {
    if (!KNOWN_CHECKS.has(id)) logger.warn('ignoring unknown check id in config', { id });
  }
  const failOn = input.failOn ?? DEFAULT_CONFIG.failOn;
  if (failOn !== 'block' && failOn !== 'warn') {
    throw new GateError('CONFIG_INVALID', `failOn must be "block" or "warn", got ${JSON.stringify(failOn)}`);
  }
  return { ignoreChecks: ignoreChecks as string[], failOn };
}
