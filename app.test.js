const request = require('supertest');
const app = require('./app');

test('GET / returns 200', async () => {
  const res = await request(app).get('/');
  expect(res.statusCode).toBe(200);
  expect(res.text).toContain('Excuse me, I\'m from the CI/CD Pipeline!');
});