import { getUser, updateUser } from '../services/user';
import { testUser } from '../test-utils/tests';

describe('User Unit Tests', () => {
  test('should retrieve user data', async () => {
    const user = await getUser(testUser.id);
    expect(user).toEqual(testUser);
  });

  test('should update user data', async () => {
    const updatedUser = { ...testUser, name: 'New Name' };
    const user = await updateUser(testUser.id, updatedUser);
    expect(user.name).toBe('New Name');
  });
});