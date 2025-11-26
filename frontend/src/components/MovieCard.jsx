// frontend/src/components/MovieCard.jsx
import React from "react";
import FavoriteButton from "./FavoriteButton";
import "./MovieCard.css";

export default function MovieCard({
  movie = {},
  isFavorite = false,
  onToggleFavorite = () => {},
  onShowDetails = () => {},
}) {
  const title = movie.Title || movie.title || "Untitled";
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : null;

  // show details (we stop propagation here so click on card won't bubble twice)
  const handleDetails = (e) => {
    e?.stopPropagation();
    onShowDetails(movie);
  };

  // NOTE: FavoriteButton already calls e.stopPropagation() so we do NOT expect an event here.
  // Just call the toggle action with the movie object.
  const handleToggle = () => {
    onToggleFavorite(movie);
  };

  return (
    <article className="movie-card" onClick={handleDetails}>
      <div className="poster">
        {poster ? <img src={poster} alt={title} /> : <div className="no-poster">No image</div>}
      </div>
      <div className="card-content">
        <h4 className="card-title">{title}</h4>
        <div className="meta-row">
          <span className="year">{movie.Year || ""}</span>
          <div className="actions">
            <button className="details-btn" onClick={handleDetails}>Details</button>
            <FavoriteButton isFavorite={isFavorite} onToggle={handleToggle} />
          </div>
        </div>
      </div>
    </article>
  );
}