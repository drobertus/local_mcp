// tests/mcpStatus.test.ts
import { describe, it, expect } from 'vitest';
import request from 'supertest';
import http from 'http';
import { handleRequest } from '../src/index';

/* Create a lightweight HTTP server using the exported handler. */
const testServer = http.createServer(handleRequest);

describe('GET /mcp/status', () => {
  it('returns status ok with a timestamp', async () => {
    const res = await request(testServer).get('/mcp/status');

    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/application\/json/);

    /* SuperTest parses JSON automatically when `Content‑Type` is JSON. */
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('timestamp');
  });
});
