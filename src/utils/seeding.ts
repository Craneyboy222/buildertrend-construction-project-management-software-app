import { query } from './database';
import { logger } from './logger';

export const seedDatabase = async () => {
  try {
    const users = await query(`INSERT INTO users (name, email, password, role) VALUES
      ('John Doe', 'john.doe@example.com', 'securepassword', 'admin'),
      ('Jane Smith', 'jane.smith@example.com', 'securepassword', 'user')
      RETURNING id`);
    logger.info('Users seeded', { count: users.rowCount });
    // Add more seeding logic for other tables
  } catch (err) {
    logger.error('Seeding error', { err });
    throw err;
  }
};