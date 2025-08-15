import { Pool } from 'pg';
import { AuditLog } from '../models/AuditLog';

class AuditLogRepository {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async findById(id: number): Promise<AuditLog | null> {
    try {
      const result = await this.pool.query('SELECT * FROM AuditLogs WHERE id = $1', [id]);
      return result.rows[0] || null;
    } catch (error) {
      console.error('Error finding audit log by ID:', error);
      throw error;
    }
  }

  async create(auditLog: AuditLog): Promise<AuditLog> {
    try {
      const result = await this.pool.query(
        'INSERT INTO AuditLogs (user_id, action, entity, entity_id, timestamp) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [auditLog.user_id, auditLog.action, auditLog.entity, auditLog.entity_id, auditLog.timestamp]
      );
      return result.rows[0];
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw error;
    }
  }

  async delete(id: number): Promise<void> {
    try {
      await this.pool.query('DELETE FROM AuditLogs WHERE id = $1', [id]);
    } catch (error) {
      console.error('Error deleting audit log:', error);
      throw error;
    }
  }
}

export default AuditLogRepository;