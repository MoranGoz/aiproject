import type { z } from 'zod';

// Small fetch wrapper: calls our API and validates the JSON with a zod schema,
// so the rest of the app gets correctly-typed data (or a clear error).
export async function apiGet<T extends z.ZodType>(path: string, schema: T): Promise<z.infer<T>> {
  const res = await fetch(`/api${path}`);
  if (!res.ok) {
    throw new Error(`GET ${path} failed: ${res.status}`);
  }
  return schema.parse(await res.json());
}
