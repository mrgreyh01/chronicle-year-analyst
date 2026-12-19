const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 20;
const requestLog = new Map<string, number[]>();

/**
 * Simple in-memory sliding-window rate limiter by client key.
 */
export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (requestLog.get(clientKey) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    requestLog.set(clientKey, timestamps);
    return false;
  }
  timestamps.push(now);
  requestLog.set(clientKey, timestamps);
  return true;
}

/**
 * Fences untrusted user text as data to resist prompt injection.
 */
export function fenceUserData(label: string, content: string): string {
  const sanitized = content.replace(/<\/?USER_DATA>/gi, "");
  return `<USER_DATA label="${label}">\n${sanitized}\n</USER_DATA>`;
}
