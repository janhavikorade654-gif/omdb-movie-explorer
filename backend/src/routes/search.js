import express from 'express';
import { searchByTitle } from '../services/omdbService.js';

const router = express.Router();

// GET /api/search?q=matrix&page=1
router.get('/', async (req, res) => {
  try {
    const q = (req.query.q || '').trim();
    const page = req.query.page ? Number(req.query.page) : 1;
    if (!q) return res.status(400).json({ error: 'q (query) parameter required' });

    const data = await searchByTitle(q, page);
    // Optionally transform or limit response shape here
    res.json(data);
  } catch (err) {
    console.error('search error', err?.message || err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;