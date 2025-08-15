import request from 'supertest';
import app from '../app';

describe('Authentication Integration Tests', () => {
  test('should successfully log in a user', async () => {
    const response = await request(app)
      .post('/api/login')
      .send({ email: 'test@example.com', password: 'password' });
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty('token');
  });
});