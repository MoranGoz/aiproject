import { defineConfig } from 'drizzle-kit';

// drizzle-kit reads this to generate SQL migrations from src/db/schema.ts
// and to apply them to the database.
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './src/db/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
