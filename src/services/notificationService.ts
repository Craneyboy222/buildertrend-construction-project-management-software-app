import { EventEmitter } from 'events';
import { logError } from '../utils/logger';

const notificationEmitter = new EventEmitter();

export class NotificationService {
  constructor() {
    // Initialize listeners if needed
  }

  sendNotification(userId: number, message: string): void {
    try {
      notificationEmitter.emit('notify', { userId, message });
    } catch (error) {
      logError('Error sending notification', error);
      throw new Error('Notification sending failed');
    }
  }

  onNotification(callback: (data: { userId: number; message: string }) => void): void {
    try {
      notificationEmitter.on('notify', callback);
    } catch (error) {
      logError('Error setting notification listener', error);
      throw new Error('Notification listener setup failed');
    }
  }
}