/* Optimization utilities */
import { Pool } from 'pg';

// Database connection pooling
const pool = new Pool({
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
});

export const query = async (text: string, params: any[] = []) => {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
};

// Example index creation
export const createIndexes = async () => {
  await query('CREATE INDEX IF NOT EXISTS idx_projects_status ON Projects(status)');
  await query('CREATE INDEX IF NOT EXISTS idx_tasks_assigned_to ON Tasks(assigned_to)');
};