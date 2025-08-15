import { Pool } from 'pg';
import { User } from '../models/User';

class UserRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<User | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Users WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding user by ID:', error);
      throw error;
    }
  }

  async create(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
        [user.name, user.email, user.password, user.role]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }

  async update(user: User): Promise<User> {
    try {
      const result = await this.pool.query(
        'UPDATE Users SET name = $1, email = $2, password = $3, role = $4 WHERE id = $5 RETURNING *',
        [user.name, user.email, user.password, user.role, user.id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Users WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting user:', error);
      throw error;
    }
  }
}

export default UserRepository;