import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

// Fallback in-memory store
const fallbackStore = new Map<string, number[]>();

let ratelimit: Ratelimit | null = null;

try {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    const redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });

    ratelimit = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(3, '10 m'),
      analytics: false,
    });
  }
} catch (error) {
  console.warn('contact.rate_limit_init_failed', 'Upstash Redis failed to initialize. Using in-memory fallback.', error);
}

export async function checkRateLimit(ip: string): Promise<{ success: boolean; limit: number; remaining: number; reset: number }> {
  if (ratelimit) {
    try {
      const { success, limit, remaining, reset } = await ratelimit.limit(ip);
      return { success, limit, remaining, reset };
    } catch (error) {
      console.warn('contact.rate_limit_check_failed', 'Upstash check failed. Falling back to in-memory.', error);
      // Fall through to fallback
    }
  }

  // Fallback map-based rate limiter (sliding window approximation)
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const limit = 3;
  
  // Cleanup old entries (simple garbage collection)
  if (Math.random() < 0.01) {
    for (const [key, timestamps] of Array.from(fallbackStore.entries())) {
      const validTimestamps = timestamps.filter(t => now - t < windowMs);
      if (validTimestamps.length === 0) {
        fallbackStore.delete(key);
      } else {
        fallbackStore.set(key, validTimestamps);
      }
    }
  }

  const g = global as typeof globalThis & { rateLimitMap?: Map<string, number[]> };
  const globalStore = g.rateLimitMap || fallbackStore;
  if (!g.rateLimitMap) {
    g.rateLimitMap = fallbackStore;
  }
  
  let timestamps: number[] = globalStore.get(ip) || [];
  timestamps = timestamps.filter(t => now - t < windowMs);
  
  if (timestamps.length >= limit) {
    return { success: false, limit, remaining: 0, reset: timestamps[0] + windowMs };
  }
  
  timestamps.push(now);
  globalStore.set(ip, timestamps);
  
  return { success: true, limit, remaining: limit - timestamps.length, reset: timestamps[0] + windowMs };
}
