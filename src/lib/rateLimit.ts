const requestWindowMap = new Map<string, number[]>();

/**
 * Simple in-memory rate limiter (default: max 6 requests per 10 minutes per IP).
 */
export function isRateLimited(ip: string, limit = 6, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const timestamps = (requestWindowMap.get(ip) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= limit) {
    requestWindowMap.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  requestWindowMap.set(ip, timestamps);
  return false;
}
