import { exec } from 'child_process';
import { logger } from './logger';

export const backupDatabase = () => {
  const command = `pg_dump --host=${process.env.DB_HOST} --port=${process.env.DB_PORT} --username=${process.env.DB_USER} --no-password --format=c --blobs --file=backup.dump ${process.env.DB_NAME}`;
  exec(command, (error, stdout, stderr) => {
    if (error) {
      logger.error('Backup error', { error });
      throw error;
    }
    logger.info('Backup completed successfully');
  });
};