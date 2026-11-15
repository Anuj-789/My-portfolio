import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config/index.js';
import contactRoutes from './routes/contactRoutes.js';

const app = express();

app.set('trust proxy', 1); // correct client IP behind Render/Vercel/etc. for rate limiting
app.use(helmet());
app.use(
  cors({
    origin(origin, cb) {
      // allow same-origin / server-to-server (no Origin header) and whitelisted sites
      if (!origin || config.clientOrigins.includes(origin)) return cb(null, true);
      return cb(new Error('Not allowed by CORS'));
    },
    methods: ['POST', 'GET'],
  })
);
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api', contactRoutes);

app.use((_req, res) => res.status(404).json({ success: false, message: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error('[server]', err.message);
  res.status(err.message === 'Not allowed by CORS' ? 403 : 500).json({
    success: false,
    message: 'Something went wrong.',
  });
});

// On Vercel the app runs as a serverless function, so only listen when running locally.
if (!process.env.VERCEL) {
  app.listen(config.port, () => {
    console.log(`Portfolio API running on http://localhost:${config.port}`);
  });
}

export default app;
