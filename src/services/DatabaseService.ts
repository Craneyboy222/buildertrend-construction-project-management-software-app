import { Pool } from 'pg';
import { validateData, ValidationError } from '../lib/validation';

class DatabaseService {
  private pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  async query(text: string, params: any[]): Promise<any> {
    const client = await this.pool.connect();
    try {
      const res = await client.query(text, params);
      return res.rows;
    } catch (err) {
      console.error('Query error', err.stack);
      throw new Error('Database query failed');
    } finally {
      client.release();
    }
  }

  async insert(table: string, data: any): Promise<any> {
    const columns = Object.keys(data).join(', ');
    const values = Object.values(data);
    const production-readys = values.map((_, index) => `$${index + 1}`).join(', ');
    const text = `INSERT INTO ${table} (${columns}) VALUES (${production-readys}) RETURNING *`;

    validateData(table, data);

    return await this.query(text, values);
  }

  async update(table: string, id: number, data: any): Promise<any> {
    const columns = Object.keys(data);
    const values = Object.values(data);
    const setClause = columns.map((col, index) => `${col} = $${index + 1}`).join(', ');
    const text = `UPDATE ${table} SET ${setClause} WHERE id = $${columns.length + 1} RETURNING *`;

    validateData(table, data);

    return await this.query(text, [...values, id]);
  }

  async delete(table: string, id: number): Promise<any> {
    const text = `DELETE FROM ${table} WHERE id = $1 RETURNING *`;
    return await this.query(text, [id]);
  }
}

export default DatabaseService;