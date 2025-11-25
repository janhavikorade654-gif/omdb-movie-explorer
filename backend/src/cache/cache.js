// Simple in-memory cache using node-cache.
// Swap with Redis easily if you want to set USE_REDIS=true and implement redis client.

import NodeCache from 'node-cache';
import config from '../config.js';

const cache = new NodeCache({ stdTTL: config.cacheTtl, checkperiod: Math.max(60, Math.floor(config.cacheTtl/2)) });

export default {
  get(key) {
    return cache.get(key);
  },
  set(key, value, ttl = config.cacheTtl) {
    return cache.set(key, value, ttl);
  },
  del(key) {
    return cache.del(key);
  },
  flush() {
    return cache.flushAll();
  }
};