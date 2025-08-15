import { Queue, Job } from 'bull';
import { Logger } from './logger';

const queue = new Queue('task-queue');

export const addJob = async (data: any) => {
  try {
    await queue.add(data);
  } catch (error) {
    Logger.error('Queue add job error:', error);
  }
};

export const processQueue = () => {
  queue.process((job: Job, done: Function) => {
    try {
      // Process job
      done();
    } catch (error) {
      Logger.error('Queue process job error:', error);
      done(new Error('Job processing failed'));
    }
  });
};