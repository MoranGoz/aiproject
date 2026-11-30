import express from 'express';
import { healthRouter } from './routes/health.route.ts';
import { errorHandler } from './middleware/error-handler.ts';

// Builds the Express app without starting it.
// Keeping this separate from index.ts lets tests import the app and call it directly.
export function createApp() {
  const app = express();

  app.use(express.json());

  app.use('/api/health', healthRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Not Found' });
  });
  app.use(errorHandler);

  return app;
}
