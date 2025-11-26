import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import searchRouter from './routes/search.js';
import movieRouter from './routes/movie.js';
import favoritesRouter from './routes/favorites.js';
import config from './config.js';

dotenv.config();

const app = express();

// Security headers
app.use(helmet());

// Allow requests from your frontend (development). origin: true allows the browser origin.
app.use(cors({ origin: true }));

// Parse JSON bodies
app.use(express.json());

// Rate limiter (simple)
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60
});
app.use(limiter);

// Health check
app.get('/health', function (req, res) {
  res.json({ ok: true });
});

// Mount API routers
app.use('/api/search', searchRouter);
app.use('/api/movie', movieRouter);
app.use('/api/favorites', favoritesRouter);

// Root info
app.get('/', function (req, res) {
  res.json({
    service: 'OMDB Backend',
    help: 'Use /api/search?q=TITLE, /api/movie/:id and /api/favorites'
  });
});

const port = config.port || 4000;

app.listen(port, function () {
  console.log('OMDB backend running on http://localhost:' + port);
});