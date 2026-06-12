// Simple in-memory cache with TTL and max size (LRU-ish eviction)
const CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_CACHE_SIZE = 100;

const cache = new Map();

export function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;

  if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
  }

  // refresh recency
  cache.delete(key);
  cache.set(key, entry);
  return entry.value;
}

export function setCached(key, value) {
  if (cache.size >= MAX_CACHE_SIZE) {
    // evict oldest (first inserted) entry
    const oldestKey = cache.keys().next().value;
    cache.delete(oldestKey);
  }
  cache.set(key, {
    value,
    expiresAt: Date.now() + CACHE_TTL_MS,
  });
}
