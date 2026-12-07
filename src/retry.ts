/**
 * Exponential backoff delay in milliseconds, clamped to `maxMs`.
 *
 * @example
 * ```js
 * exponentialBackoff(1, 100, 5000); // 100
 * ```
 *
 * @group retry
 */
export function exponentialBackoff(
  attempt: number,
  baseMs: number,
  maxMs: number,
): number {
  if (attempt < 1 || baseMs < 0) {
    throw new RangeError(
      `exponentialBackoff: attempt must be >= 1 and baseMs must be >= 0 (got attempt=${attempt}, baseMs=${baseMs})`,
    );
  }
  const delay = baseMs * Math.pow(2, attempt - 1);
  return Math.min(delay, maxMs);
}