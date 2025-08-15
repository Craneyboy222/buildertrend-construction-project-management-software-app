import { Pool } from 'pg';
import { Category } from '../models/Category';

class CategoryRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Category | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Categories WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding category by ID:', error);
      throw error;
    }
  }

  async create(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Categories (name, description) VALUES ($1, $2) RETURNING *',
        [category.name, category.description]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }

  async update(category: Category): Promise<Category> {
    try {
      const result = await this.pool.query(
        'UPDATE Categories SET name = $1, description = $2 WHERE id = $3 RETURNING *',
        [category.name, category.description, category.id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating category:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Categories WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting category:', error);
      throw error;
    }
  }
}

export default CategoryRepository;