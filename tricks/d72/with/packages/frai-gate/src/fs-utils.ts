import fs from 'node:fs';

/** Reads a UTF-8 text file. Validators stay synchronous, so file access goes through these helpers. */
export function readText(filePath: string): string {
  return fs.readFileSync(filePath, 'utf8');
}

export function fileExists(filePath: string): boolean {
  return fs.existsSync(filePath);
}

/** Reads and parses a JSON file. */
export function readJson<T = unknown>(filePath: string): T {
  return JSON.parse(readText(filePath)) as T;
}
