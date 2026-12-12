const requestWindowMap = new Map<string, number[]>();
const MAX_BUCKETS = 2000;

/**
 * Bounded in-memory sliding-window rate limiter (default: max 6 requests per 10 minutes per IP).
 * Caps tracked buckets to prevent unbounded memory growth under distributed bursts.
 */
export function isRateLimited(ip: string, limit = 6, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const existing = requestWindowMap.get(ip) || [];
  const active = existing.filter((t) => now - t < windowMs);

  if (active.length >= limit) {
    requestWindowMap.set(ip, active);
    return true;
  }

  if (!requestWindowMap.has(ip) && requestWindowMap.size >= MAX_BUCKETS) {
    const oldestKey = requestWindowMap.keys().next().value;
    if (oldestKey !== undefined) {
      requestWindowMap.delete(oldestKey);
    }
  }

  active.push(now);
  requestWindowMap.set(ip, active);
  return false;
}
