// frontend/src/components/MovieDetail.jsx
import React, { useEffect, useState } from "react";
import "./MovieDetail.css";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:4000";

export default function MovieDetail({ imdbID }) {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!imdbID) {
      setMovie(null);
      setError("");
      return;
    }
    setLoading(true);
    setError("");
    setMovie(null);
    let mounted = true;
    fetch(`${BACKEND_URL}/api/movie/${imdbID}`)
      .then((r) => r.json())
      .then((data) => {
        if (!mounted) return;
        if (data?.Error) setError(data.Error);
        else setMovie(data);
      })
      .catch((err) => {
        if (mounted) setError(err.message || "Unable to load");
      })
      .finally(() => mounted && setLoading(false));
    return () => { mounted = false; };
  }, [imdbID]);

  if (!imdbID) return <div className="muted">Select a movie to view details.</div>;
  if (loading) return <div className="muted">Loading details…</div>;
  if (error) return <div className="error">{error}</div>;
  if (!movie) return null;

  return (
    <div className="movie-detail">
      <h4>{movie.Title} {movie.Year ? `(${movie.Year})` : ""}</h4>
      <p><strong>Genre:</strong> {movie.Genre}</p>
      <p><strong>Director:</strong> {movie.Director}</p>
      <p><strong>Actors:</strong> {movie.Actors}</p>
      <p className="plot">{movie.Plot}</p>
      <p><strong>IMDB:</strong> {movie.imdbRating} ({movie.imdbVotes})</p>
    </div>
  );
}