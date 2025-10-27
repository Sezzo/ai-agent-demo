/**
 * In-memory cache implementation for news articles
 */

class Cache {
  constructor() {
    this.store = new Map();
    this.ttl = new Map(); // Store TTL (time-to-live) for each key
    this.cacheDuration = (process.env.CACHE_DURATION || 30) * 60 * 1000; // Default 30 minutes
  }

  /**
   * Set a value in cache with optional custom TTL
   * @param {string} key
   * @param {*} value
   * @param {number} ttlMs - TTL in milliseconds (optional)
   */
  set(key, value, ttlMs = null) {
    const duration = ttlMs || this.cacheDuration;
    this.store.set(key, value);

    // Clear old timeout if exists
    if (this.ttl.has(key)) {
      clearTimeout(this.ttl.get(key));
    }

    // Set new timeout
    const timeout = setTimeout(() => {
      this.store.delete(key);
      this.ttl.delete(key);
      console.log(`Cache expired for key: ${key}`);
    }, duration);

    this.ttl.set(key, timeout);
  }

  /**
   * Get a value from cache
   * @param {string} key
   * @returns {* | null}
   */
  get(key) {
    return this.store.has(key) ? this.store.get(key) : null;
  }

  /**
   * Check if a key exists in cache
   * @param {string} key
   * @returns {boolean}
   */
  has(key) {
    return this.store.has(key);
  }

  /**
   * Delete a specific key from cache
   * @param {string} key
   */
  delete(key) {
    if (this.ttl.has(key)) {
      clearTimeout(this.ttl.get(key));
      this.ttl.delete(key);
    }
    this.store.delete(key);
  }

  /**
   * Clear all cache
   */
  clear() {
    for (const timeout of this.ttl.values()) {
      clearTimeout(timeout);
    }
    this.store.clear();
    this.ttl.clear();
    console.log('Cache cleared');
  }

  /**
   * Get cache statistics
   */
  getStats() {
    return {
      size: this.store.size,
      keys: Array.from(this.store.keys()),
      cacheDuration: this.cacheDuration / 1000 + ' seconds'
    };
  }
}

module.exports = new Cache();
