import { Pool } from 'pg';
import { Product } from '../models/Product';

class ProductRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Product | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Products WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding product by ID:', error);
      throw error;
    }
  }

  async create(product: Product): Promise<Product> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Products (name, description, price, category_id) VALUES ($1, $2, $3, $4) RETURNING *',
        [product.name, product.description, product.price, product.category_id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  async update(product: Product): Promise<Product> {
    try {
      const result = await this.pool.query(
        'UPDATE Products SET name = $1, description = $2, price = $3, category_id = $4 WHERE id = $5 RETURNING *',
        [product.name, product.description, product.price, product.category_id, product.id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Products WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }
}

export default ProductRepository;