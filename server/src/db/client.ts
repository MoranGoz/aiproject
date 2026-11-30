import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { env } from '../config/env.ts';
import * as schema from './schema.ts';

// A Pool keeps a few open connections to Postgres and reuses them between requests.
export const pool = new Pool({ connectionString: env.DATABASE_URL });

// `db` is what the rest of the code uses to run typed queries.
export const db = drizzle(pool, { schema });
