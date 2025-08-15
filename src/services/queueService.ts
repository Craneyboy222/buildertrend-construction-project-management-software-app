import { Queue, Worker } from 'bullmq';
import { logError } from '../utils/logger';

/* Queue service with job processing */
class QueueService {
  private queue = new Queue('jobQueue');

  constructor() {
    const worker = new Worker('jobQueue', async job => {
      try {
        console.log('Processing job:', job.name);
        // Implement job processing logic
        job.updateProgress(100);
      } catch (error) {
        logError('QueueService - job processing', error);
      }
    });
  }

  async addJob(name: string, data: any) {
    try {
      await this.queue.add(name, data);
    } catch (error) {
      logError('QueueService - addJob', error);
    }
  }
}

export default new QueueService();