export type LogLevel = 'info' | 'warn' | 'error';

/** Writes one prefixed log line. Keep console.* calls out of library code and go through this helper. */
export function log(level: LogLevel, message: string): void {
  const line = `[frai-gate] ${message}`;
  if (level === 'error') console.error(line);
  else if (level === 'warn') console.warn(line);
  else console.log(line);
}
