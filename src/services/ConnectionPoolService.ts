import { Pool } from 'pg';

class ConnectionPoolService {
  private static pool: Pool;

  static initializePool(connectionString: string): Pool {
    if (!this.pool) {
      this.pool = new Pool({ connectionString });
    }
    return this.pool;
  }

  static getPool(): Pool {
    if (!this.pool) {
      throw new Error('Connection pool is not initialized');
    }
    return this.pool;
  }
}

export default ConnectionPoolService;