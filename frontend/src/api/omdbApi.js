// frontend/src/api/omdbApi.js
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export async function searchAPI(q, page = 1) {
  const res = await fetch(`${BASE}/api/search?q=${encodeURIComponent(q)}&page=${page}`);
  return res.json();
}

export async function getMovieAPI(id) {
  const res = await fetch(`${BASE}/api/movie/${encodeURIComponent(id)}`);
  return res.json();
}