import { Client } from 'pg';
import { logger } from './logger';

const client = new Client({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 5432,
});

export const runMigrations = async () => {
  try {
    await client.connect();
    const migrations = [
      `CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, name VARCHAR(100), email VARCHAR(100) UNIQUE NOT NULL, password VARCHAR(100) NOT NULL, role VARCHAR(50))`,
      `CREATE TABLE IF NOT EXISTS projects (id SERIAL PRIMARY KEY, name VARCHAR(100), description TEXT, start_date DATE, end_date DATE, budget NUMERIC, status VARCHAR(50))`,
      `CREATE TABLE IF NOT EXISTS tasks (id SERIAL PRIMARY KEY, project_id INT REFERENCES projects(id), name VARCHAR(100), description TEXT, assigned_to INT REFERENCES users(id), start_date DATE, end_date DATE, status VARCHAR(50))`,
      `CREATE TABLE IF NOT EXISTS documents (id SERIAL PRIMARY KEY, project_id INT REFERENCES projects(id), name VARCHAR(100), file_path VARCHAR(255), uploaded_by INT REFERENCES users(id), upload_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`,
      `CREATE TABLE IF NOT EXISTS messages (id SERIAL PRIMARY KEY, project_id INT REFERENCES projects(id), sender_id INT REFERENCES users(id), recipient_id INT REFERENCES users(id), message TEXT, timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`,
      `CREATE TABLE IF NOT EXISTS time_entries (id SERIAL PRIMARY KEY, task_id INT REFERENCES tasks(id), user_id INT REFERENCES users(id), hours NUMERIC, date DATE)`,
      `CREATE TABLE IF NOT EXISTS bids (id SERIAL PRIMARY KEY, project_id INT REFERENCES projects(id), contractor_id INT, amount NUMERIC, status VARCHAR(50))`,
      `CREATE TABLE IF NOT EXISTS subcontractors (id SERIAL PRIMARY KEY, project_id INT REFERENCES projects(id), name VARCHAR(100), contact_info TEXT, status VARCHAR(50))`,
      `CREATE TABLE IF NOT EXISTS reports (id SERIAL PRIMARY KEY, project_id INT REFERENCES projects(id), type VARCHAR(100), generated_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP, data JSONB)`
    ];
    for (const migration of migrations) {
      await client.query(migration);
      logger.info('Migration executed successfully', { migration });
    }
  } catch (err) {
    logger.error('Migration error', { err });
    throw err;
  } finally {
    await client.end();
  }
};