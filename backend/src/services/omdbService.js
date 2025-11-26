// backend/src/services/omdbService.js
import fetch from 'node-fetch';
import config from '../config.js';

// Accept either env name or config property
const OMDB_API_KEY =
  config.OMDB_API_KEY ??
  config.omdbApiKey ??
  process.env.OMDB_API_KEY ??
  process.env.omdbApiKey;

if (!OMDB_API_KEY) {
  console.warn('[omdbService] OMDB API key not found. Set OMDB_API_KEY in .env');
}

async function fetchOmdb(params) {
  if (!OMDB_API_KEY) throw new Error('OMDB_API_KEY not set');
  const url = `https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&${params}`;
  const res = await fetch(url);
  const json = await res.json();
  return json;
}

/**
 * Search by title (named export searchByTitle)
 */
export async function searchByTitle(title, page = 1) {
  const params = `s=${encodeURIComponent(title)}&page=${Number(page)}`;
  return fetchOmdb(params);
}

/**
 * Get full movie by IMDB id (named export getMovieById)
 */
export async function getMovieById(imdbId) {
  const params = `i=${encodeURIComponent(imdbId)}&plot=full`;
  return fetchOmdb(params);
}

/**
 * Provide backwards-compatible alias getById because some routes import that name.
 */
export const getById = getMovieById;

/**
 * Default export (optional) — keep for compatibility if some files import default.
 */
export default {
  searchByTitle,
  getMovieById,
  getById
};