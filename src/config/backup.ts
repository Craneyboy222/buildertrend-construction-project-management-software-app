/* Backup configuration */

export const BACKUP_CONFIG = {
  frequency: 'daily', // Options: 'hourly', 'daily', 'weekly', 'monthly'
  time: '02:00', // Time in 24-hour format when backup should occur
  location: 's3://enterprise-app-backups', // S3 bucket for backups
  retentionPeriod: 30, // Retention period in days
  encryption: true, // Enable encryption for backups
  notificationEmail: 'it-admin@example.com', // Email to notify upon backup completion
  maxRetries: 3 // Maximum number of retry attempts for failed backups
};
