import { Pool } from 'pg';

export const createPool = (connectionString: string): Pool => {
  return new Pool({ connectionString });
};

export const closePool = async (pool: Pool): Promise<void> => {
  await pool.end();
};