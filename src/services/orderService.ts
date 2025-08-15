import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { Order, OrderStatus } from '../types';

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

export class OrderService {
  async createOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      // Validate request
      const { projectId, items, totalAmount } = req.body;
      if (!projectId || !items || totalAmount == null) {
        res.status(400).json({ error: 'Invalid request data' });
        return;
      }

      // Authenticate and authorize
      const token = req.headers.authorization?.split(' ')[1];
      if (!token) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
      const userId = (decoded as any).id;

      // Insert order into DB
      const result = await pool.query(
        'INSERT INTO Orders (project_id, user_id, items, total_amount, status) VALUES ($1, $2, $3, $4, $5) RETURNING id',
        [projectId, userId, JSON.stringify(items), totalAmount, OrderStatus.PENDING]
      );

      res.status(201).json({ orderId: result.rows[0].id });
    } catch (error) {
      console.error('Error creating order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const result = await pool.query(
        'SELECT * FROM Orders WHERE id = $1',
        [id]
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }

      res.status(200).json(result.rows[0]);
    } catch (error) {
      console.error('Error fetching order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async updateOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!Object.values(OrderStatus).includes(status)) {
        res.status(400).json({ error: 'Invalid order status' });
        return;
      }

      const result = await pool.query(
        'UPDATE Orders SET status = $1 WHERE id = $2 RETURNING *',
        [status, id]
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }

      res.status(200).json(result.rows[0]);
    } catch (error) {
      console.error('Error updating order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async deleteOrder(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const result = await pool.query(
        'DELETE FROM Orders WHERE id = $1 RETURNING *',
        [id]
      );

      if (result.rows.length === 0) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }

      res.status(200).json({ message: 'Order deleted successfully' });
    } catch (error) {
      console.error('Error deleting order:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const orderService = new OrderService();