import dotenv from 'dotenv';
dotenv.config();

export default {
  port: process.env.PORT || 4000,
  omdbApiKey: process.env.OMDB_API_KEY,
  cacheTtl: Number(process.env.CACHE_TTL_SECONDS || 3600),
  useRedis: (process.env.USE_REDIS || 'false') === 'true',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379'
};