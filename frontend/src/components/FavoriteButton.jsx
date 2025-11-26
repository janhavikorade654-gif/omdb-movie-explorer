// frontend/src/components/FavoriteButton.jsx
import React from "react";
import "./FavoriteButton.css";

export default function FavoriteButton({ isFavorite = false, onToggle = () => {} }) {
  const label = isFavorite ? "Remove favorite" : "Add favorite";
  return (
    <button
      className={`fav-btn ${isFavorite ? "is-fav" : ""}`}
      onClick={(e) => { e.stopPropagation(); onToggle(); }}
      aria-pressed={isFavorite}
      title={label}
    >
      {isFavorite ? "★" : "☆"}
    </button>
  );
}