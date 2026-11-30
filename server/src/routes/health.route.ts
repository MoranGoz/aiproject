import { Router } from 'express';
import { sql } from 'drizzle-orm';
import type { HealthResponse } from '@app/shared';
import { db } from '../db/client.ts';

export const healthRouter = Router();

// GET /api/health – tells us the API is alive and whether it can reach the database.
healthRouter.get('/', async (_req, res) => {
  let dbStatus: HealthResponse['db'] = 'down';
  try {
    await db.execute(sql`select 1`);
    dbStatus = 'up';
  } catch {
    // DB not reachable – the API itself is still fine, so we just report it.
  }

  const body: HealthResponse = {
    status: 'ok',
    db: dbStatus,
    timestamp: new Date().toISOString(),
  };
  res.json(body);
});
