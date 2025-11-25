import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import searchRouter from './routes/search.js';
import movieRouter from './routes/movie.js';
import config from './config.js';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 60000, // 1 minute
  max: 60
});
app.use(limiter);

// Health route
app.get('/health', function (req, res) {
  res.json({ ok: true });
});

// API routes
app.use('/api/search', searchRouter);
app.use('/api/movie', movieRouter);

// Root endpoint
app.get('/', function (req, res) {
  res.json({
    service: 'OMDB Backend',
    help: 'Use /api/search?q=TITLE and /api/movie/:id'
  });
});

const port = config.port;

// Removed template string → replaced with string concatenation
app.listen(port, function () {
  console.log('OMDB backend running on http://localhost:' + port);
});