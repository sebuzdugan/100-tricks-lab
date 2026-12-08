/** Error type for frai-gate failures that callers can tell apart from programming errors. */
export class FraiError extends Error {
  readonly code: string;

  constructor(message: string, code = 'FRAI_ERROR') {
    super(message);
    this.name = 'FraiError';
    this.code = code;
  }
}

/** Throws a FraiError. Use it for every expected failure: `fail('spec not found', 'SPEC_NOT_FOUND')`. */
export function fail(message: string, code?: string): never {
  throw new FraiError(message, code);
}
