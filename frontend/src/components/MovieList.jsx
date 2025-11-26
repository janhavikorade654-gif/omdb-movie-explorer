// frontend/src/components/MovieList.jsx
import React from "react";
import MovieCard from "./MovieCard";
import "./MovieList.css";

export default function MovieList({
  movies = [],
  favorites = [],
  onToggleFavorite = () => {},
  onShowDetails = () => {},
}) {
  return (
    <div className="movie-list">
      {movies.map((m) => {
        const id = m.imdbID || m.id || m.movieId;
        return (
          <MovieCard
            key={id || m.Title}
            movie={m}
            isFavorite={favorites.some((f) => f.imdbID === id)}
            onToggleFavorite={() => onToggleFavorite(m)}
            onShowDetails={() => onShowDetails(m)}
          />
        );
      })}
    </div>
  );
}