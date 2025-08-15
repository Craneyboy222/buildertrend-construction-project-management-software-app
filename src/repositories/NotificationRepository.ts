import { Pool } from 'pg';
import { Notification } from '../models/Notification';

class NotificationRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<Notification | null> {
    try {
      const result = await this.pool.query('SELECT * FROM Notifications WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding notification by ID:', error);
      throw error;
    }
  }

  async create(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'INSERT INTO Notifications (user_id, message, read_status, timestamp) VALUES ($1, $2, $3, $4) RETURNING *',
        [notification.user_id, notification.message, notification.read_status, notification.timestamp]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }

  async update(notification: Notification): Promise<Notification> {
    try {
      const result = await this.pool.query(
        'UPDATE Notifications SET user_id = $1, message = $2, read_status = $3, timestamp = $4 WHERE id = $5 RETURNING *',
        [notification.user_id, notification.message, notification.read_status, notification.timestamp, notification.id]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error updating notification:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM Notifications WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting notification:', error);
      throw error;
    }
  }
}

export default NotificationRepository;