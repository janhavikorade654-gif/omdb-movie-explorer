import express from 'express';
import { getById } from '../services/omdbService.js';

const router = express.Router();

// GET /api/movie/:id
router.get('/:id', async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) return res.status(400).json({ error: 'id parameter required' });

    const data = await getById(id);
    res.json(data);
  } catch (err) {
    console.error('movie error', err?.message || err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;