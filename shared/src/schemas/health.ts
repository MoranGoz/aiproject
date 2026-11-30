import { z } from 'zod';

// One schema, used by BOTH sides:
// the server builds a response that matches it, the client validates what it receives.
export const HealthResponseSchema = z.object({
  status: z.literal('ok'),
  db: z.enum(['up', 'down']),
  timestamp: z.string(),
});

// The TypeScript type is inferred from the schema, so they can never drift apart.
export type HealthResponse = z.infer<typeof HealthResponseSchema>;
