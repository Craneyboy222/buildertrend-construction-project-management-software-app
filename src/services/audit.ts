import { writeFile } from 'fs';
import { promisify } from 'util';

const writeFileAsync = promisify(writeFile);

export const logSecurityEvent = async (event: string, details: any) => {
  const logEntry = {
    timestamp: new Date().toISOString(),
    event,
    details
  };
  await writeFileAsync('security.log', JSON.stringify(logEntry) + '\n', { flag: 'a' });
};