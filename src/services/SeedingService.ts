import { Pool } from 'pg';

class SeedingService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async seed(): Promise<void> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      // Add seed data logic here
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      console.error('Seeding error', err);
      throw new Error('Seeding failed');
    } finally {
      client.release();
    }
  }
}

export default SeedingService;