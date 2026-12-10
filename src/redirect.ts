/**
 * Validates a redirect target against a list of allowed hosts.
 *
 * Returns the input unchanged when it is a safe relative path (a path
 * starting with exactly one `/`) or an `http:`/`https:` URL whose host is
 * present in `allowedHosts` (case-insensitive), as long as the input contains
 * no `\` and no control characters (U+0000 to U+001F or U+007F).
 *
 * Otherwise throws a `RangeError` whose message contains the input.
 */
const hasBackslash = (input: string) => input.includes("\\");

// eslint-disable-next-line no-control-regex
const hasControlChar = (input: string) => /[\u0000-\u001F\u007F]/.test(input);

/**
 * Validates a redirect target against a list of allowed hosts.
 *
 * Returns the input unchanged when it is a safe relative path (a path
 * starting with exactly one `/`) or an `http:`/`https:` URL whose host is
 * present in `allowedHosts` (case-insensitive), as long as the input contains
 * no `\` and no control characters (U+0000 to U+001F or U+007F).
 *
 * Otherwise throws a `RangeError` whose message contains the input.
 */
export function safeRedirectTarget(input: string, allowedHosts: string[]): string {
  if (hasBackslash(input) || hasControlChar(input)) {
    throw new RangeError(`Invalid redirect target: ${input}`);
  }

  // A path starting with exactly one "/" is a safe relative path.
  if (input.startsWith("/") && !input.startsWith("//")) {
    return input;
  }

  // Absolute http(s) URLs: the host is everything after the last "@"
  // (userinfo) and before the first ":" (port), matched case-insensitively.
  const match = input.match(/^https?:\/\/([^/?#]*)/i);
  if (match) {
    const authority = match[1]!;
    const at = authority.lastIndexOf("@");
    const hostPort = at === -1 ? authority : authority.slice(at + 1);
    const colon = hostPort.indexOf(":");
    const host = (colon === -1 ? hostPort : hostPort.slice(0, colon)).toLowerCase();
    if (host && allowedHosts.some((allowed) => allowed.toLowerCase() === host)) {
      return input;
    }
  }

  throw new RangeError(`Invalid redirect target: ${input}`);
}