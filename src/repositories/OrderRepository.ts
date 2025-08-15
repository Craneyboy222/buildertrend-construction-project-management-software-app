import { Pool } from 'pg';
import { Order } from '../models/Order';

class OrderRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Order | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Orders WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding order by ID:', error);
      throw error;
    }
  }

  async create(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Orders (user_id, product_id, quantity, total_price, status) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [order.user_id, order.product_id, order.quantity, order.total_price, order.status]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }

  async update(order: Order): Promise<Order> {
    try {
      const result = await this.pool.query(
        'UPDATE Orders SET user_id = $1, product_id = $2, quantity = $3, total_price = $4, status = $5 WHERE id = $6 RETURNING *',
        [order.user_id, order.product_id, order.quantity, order.total_price, order.status, order.id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating order:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Orders WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting order:', error);
      throw error;
    }
  }
}

export default OrderRepository;