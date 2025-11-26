import fs from 'fs';
import path from 'path';

const favoritesFile = path.resolve('backend/favorites.json');

// Read all favorites
export function getFavorites() {
    try {
        const data = fs.readFileSync(favoritesFile, 'utf-8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

// Add favorite movie
export function addFavorite(movie) {
    const favorites = getFavorites();
    favorites.push(movie);
    fs.writeFileSync(favoritesFile, JSON.stringify(favorites, null, 2));
    return favorites;
}

// Remove favorite
export function removeFavorite(id) {
    let favorites = getFavorites();
    favorites = favorites.filter(m => m.imdbID !== id);
    fs.writeFileSync(favoritesFile, JSON.stringify(favorites, null, 2));
    return favorites;
}