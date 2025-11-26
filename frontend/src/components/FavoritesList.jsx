// frontend/src/components/FavoritesList.jsx
import React from "react";
import "./FavoritesList.css";

export default function FavoritesList({ favorites = [], onShowDetails = () => {}, onRemove = () => {} }) {
  if (!favorites || favorites.length === 0) {
    return <p className="muted">No favorites yet. Click the star on a movie to add it here.</p>;
  }

  return (
    <ul className="favorites-list">
      {favorites.map((f) => (
        <li key={f.imdbID} className="fav-item">
          <button className="fav-link" onClick={() => onShowDetails(f.imdbID)}>
            {f.Title} {f.Year ? `(${f.Year})` : ""}
          </button>
          <button className="remove" onClick={() => onRemove(f.imdbID)}>✕</button>
        </li>
      ))}
    </ul>
  );
}