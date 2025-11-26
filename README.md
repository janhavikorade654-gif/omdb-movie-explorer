# OMDB Movie Explorer

A small movie search app using the OMDB API with a lightweight backend and a modern React frontend.
This project includes search, movie details and a favorites list.

---

## Demo / Screenshots

Screenshots are in the screenshots folder:
- screenshots/home.png — Home screen
- screenshots/search-results.png — Search results
- screenshots/movie-details.png — Movie details modal/page
- screenshots/favorites.png — Favorites list with saved movies
- screenshots/backend-terminal.png — Backend running in terminal

---

## Features

- Search movies by title using OMDB (via a backend proxy)
- Movie details view
- Favorite (star) movies and persist them locally (or via backend)
- Responsive layout with simple modern UI
- Clear separation of frontend (Vite + React) and backend (Node/Express)

---

## Repo structure

omdb/ ├─ backend/ │  ├─ src/ │  ├─ package.json │  └─ favorites.json ├─ frontend/ │  ├─ src/ │  │  ├─ components/ │  │  └─ assets/ │  ├─ package.json └─ README.md