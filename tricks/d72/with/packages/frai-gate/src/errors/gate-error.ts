/**
 * Expected frai-gate failures (bad input files, missing specs). `code` is stable and machine-readable;
 * `message` is for people. Pass the underlying error as `cause` when wrapping one.
 */
export class GateError extends Error {
  readonly code: string;
  readonly cause?: unknown;

  constructor(code: string, message: string, options?: { cause?: unknown }) {
    super(message);
    this.name = 'GateError';
    this.code = code;
    if (options && 'cause' in options) this.cause = options.cause;
  }
}

export function isGateError(error: unknown): error is GateError {
  return error instanceof GateError;
}
