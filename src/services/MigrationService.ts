import { Pool } from 'pg';
import { runMigrations } from '../lib/migrations';

class MigrationService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async migrate(): Promise<void> {
    try {
      await runMigrations(this.pool);
    } catch (err) {
      console.error('Migration error', err);
      throw new Error('Migration failed');
    }
  }
}

export default MigrationService;