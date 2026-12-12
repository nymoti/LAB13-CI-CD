const request = require('supertest');
const app = require('../src/app');

test('health is public and reports the server status', async () => {
  await request(app).get('/api/health').expect(200, { status: 'ok' });
});

test('the OpenAPI document describes the price endpoint', async () => {
  const response = await request(app).get('/api-docs.json').expect(200);
  expect(response.body.paths['/api/products/{id}/price'].get).toBeDefined();
});
