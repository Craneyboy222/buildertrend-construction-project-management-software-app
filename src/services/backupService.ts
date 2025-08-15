import { exec } from 'child_process';

class BackupService {
  async backupDatabase(): Promise<void> {
    const command = 'pg_dump -U postgres -d mydatabase -F c -b -v -f backup.tar';
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup error', error);
        throw new Error('Database backup failed');
      }
      console.log('Backup stdout:', stdout);
      console.error('Backup stderr:', stderr);
    });
  }
}

export default BackupService;