import { login, register } from '../services/auth';
import { testUser } from '../test-utils/tests';

describe('Authentication Unit Tests', () => {
  test('should successfully log in a user', async () => {
    const response = await login(testUser.email, testUser.password);
    expect(response).toHaveProperty('token');
  });

  test('should successfully register a user', async () => {
    const response = await register(testUser);
    expect(response).toHaveProperty('id');
  });

  test('should throw error for invalid credentials', async () => {
    await expect(login('invalid@example.com', 'wrongpassword')).rejects.toThrow('Invalid credentials');
  });
});