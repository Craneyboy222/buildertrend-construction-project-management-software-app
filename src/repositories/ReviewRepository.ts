import { Pool } from 'pg';
import { Review } from '../models/Review';

class ReviewRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Review | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Reviews WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding review by ID:', error);
      throw error;
    }
  }

  async create(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Reviews (user_id, product_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *',
        [review.user_id, review.product_id, review.rating, review.comment]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  }

  async update(review: Review): Promise<Review> {
    try {
      const result = await this.pool.query(
        'UPDATE Reviews SET user_id = $1, product_id = $2, rating = $3, comment = $4 WHERE id = $5 RETURNING *',
        [review.user_id, review.product_id, review.rating, review.comment, review.id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating review:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Reviews WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting review:', error);
      throw error;
    }
  }
}

export default ReviewRepository;