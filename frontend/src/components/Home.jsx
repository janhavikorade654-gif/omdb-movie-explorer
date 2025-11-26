// frontend/src/components/Home.jsx
import React, { useEffect, useState } from "react";
import MovieList from "./MovieList";
import FavoritesList from "./FavoritesList";
import MovieDetail from "./MovieDetail";
import "./Home.css";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";
const FAV_KEY = "omdb_favorites_v2";

export default function Home() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.warn("Could not persist favorites", e);
    }
  }, [favorites]);

  const isFavorite = (id) => favorites.some((f) => f.imdbID === id);

  const toggleFavorite = (movie) => {
    if (!movie || !movie.imdbID) return;
    setFavorites((prev) => {
      if (prev.some((f) => f.imdbID === movie.imdbID)) {
        return prev.filter((f) => f.imdbID !== movie.imdbID);
      }
      const small = {
        imdbID: movie.imdbID,
        Title: movie.Title,
        Year: movie.Year,
        Poster: movie.Poster,
      };
      return [small, ...prev];
    });
  };

  const removeFavorite = (id) => {
    setFavorites((prev) => prev.filter((f) => f.imdbID !== id));
  };

  async function doSearch(e) {
    if (e) e.preventDefault();
    const term = (query || "").trim();
    if (!term) {
      setError("Please type a movie name to search.");
      setMovies([]);
      return;
    }
    setError("");
    setLoading(true);
    setSelectedId(null);
    try {
      const res = await fetch(
       ` ${BACKEND_URL}/api/search?q=${encodeURIComponent(term)}`
      );
      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(`Server ${res.status} ${txt}`);
      }
      const data = await res.json();
      let list = [];
      if (Array.isArray(data)) list = data;
      else if (data?.Search) list = data.Search;
      else if (data?.results) list = data.results;
      else if (data?.Error) {
        setError(data.Error);
      }
      setMovies(list || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Search failed");
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  function handleShowDetails(idOrMovie) {
    const id = typeof idOrMovie === "string" ? idOrMovie : idOrMovie?.imdbID;
    if (!id) return;
    setSelectedId(id);
  }

  return (
    <div className="home-wrap">
      <header className="home-header">
        <h1>OMDB Movie Explorer</h1>
        <div className="header-meta">
          <span className="fav-pill">Favorites: {favorites.length}</span>
        </div>
      </header>

      <section className="home-search">
        <form onSubmit={doSearch} className="search-form">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            placeholder="Search movies (e.g. Harry Potter)"
            aria-label="Search movies"
          />
          <button className="search-btn" type="submit" disabled={loading}>
            {loading ? "Searching…" : "Search"}
          </button>
        </form>
        {error && <div className="error">{error}</div>}
      </section>

      <section className="home-grid">
        <main className="results-column">
          <h2>Results</h2>
          {!loading && movies.length === 0 && (
            <div className="muted">No results. Try a search.</div>
          )}
          {loading && <div className="muted">Loading results…</div>}

          {movies.length > 0 && (
            <MovieList
              movies={movies}
              favorites={favorites}
              onToggleFavorite={toggleFavorite}
              onShowDetails={handleShowDetails}
            />
          )}
        </main>

        <aside className="side-column">
          <div className="panel">
            <h3>Details</h3>
            <MovieDetail imdbID={selectedId} />
          </div>

          <div className="panel">
            <h3>Favorites</h3>
            <FavoritesList
              favorites={favorites}
              onShowDetails={handleShowDetails}
              onRemove={removeFavorite}
            />
          </div>
        </aside>
      </section>

      <footer className="home-footer">
        Built with ♥ • Uses OMDB API • Make sure backend API key is configured.
      </footer>
    </div>
  );
}