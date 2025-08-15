import { Pool } from 'pg';

export const runMigrations = async (pool: Pool): Promise<void> => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    // Add migration scripts here
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('Migration error', err);
    throw new Error('Migration failed');
  } finally {
    client.release();
  }
};