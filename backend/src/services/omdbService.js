import axios from 'axios';
import config from '../config.js';
import cache from '../cache/cache.js';

const OMDB_BASE = 'https://www.omdbapi.com/';

if (!config.omdbApiKey) {
  console.warn('WARNING: OMDB_API_KEY is not set in .env. Set OMDB_API_KEY to use the OMDB API.');
}

export async function searchByTitle(title, page = 1) {
  const cacheKey = 'search:' + title + ':' + page;

  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const params = { apikey: config.omdbApiKey, s: title, page: page };
  const response = await axios.get(OMDB_BASE, { params });

  cache.set(cacheKey, response.data);
  return response.data;
}

export async function getById(imdbID) {
  const cacheKey = 'movie:' + imdbID;

  const cached = cache.get(cacheKey);
  if (cached) return cached;

  const params = { apikey: config.omdbApiKey, i: imdbID, plot: 'full' };
  const response = await axios.get(OMDB_BASE, { params });

  cache.set(cacheKey, response.data);
  return response.data;
}