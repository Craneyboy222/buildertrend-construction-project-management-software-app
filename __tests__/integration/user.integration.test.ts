import request from 'supertest';
import app from '../app';
import { testUser } from '../test-utils/tests';

describe('User Integration Tests', () => {
  test('should retrieve user profile', async () => {
    const response = await request(app)
      .get(`/api/users/${testUser.id}`)
      .set('Authorization', `Bearer token`);
    expect(response.statusCode).toBe(200);
    expect(response.body).toMatchObject({ email: testUser.email });
  });
});