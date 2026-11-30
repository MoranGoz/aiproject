import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { HealthResponseSchema } from '@app/shared';
import { createApp } from './app.ts';

describe('GET /api/health', () => {
  it('returns a response that matches the shared schema', async () => {
    const res = await request(createApp()).get('/api/health');

    expect(res.status).toBe(200);
    expect(HealthResponseSchema.safeParse(res.body).success).toBe(true);
  });

  it('returns 404 JSON for unknown routes', async () => {
    const res = await request(createApp()).get('/api/nope');
    expect(res.status).toBe(404);
  });
});
