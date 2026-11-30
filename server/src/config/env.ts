import { z } from 'zod';

// Validate environment variables once at startup.
// If something is missing or wrong, the server crashes immediately with a clear message
// instead of failing later in a confusing way.
const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.url(),
});

export const env = EnvSchema.parse(process.env);
