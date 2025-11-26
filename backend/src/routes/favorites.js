import express from 'express';
import { getFavorites, addFavorite, removeFavorite } from '../services/favoritesService.js';

const router = express.Router();

router.get('/', (req, res) => {
    res.json(getFavorites());
});

router.post('/', (req, res) => {
    const movie = req.body;
    res.json(addFavorite(movie));
});

router.delete('/:id', (req, res) => {
    const id = req.params.id;
    res.json(removeFavorite(id));
});

export default router;