import redis from 'redis';
import { promisify } from 'util';
import { logError } from '../utils/logger';

/* Cache service with Redis integration */
class CacheService {
  private client = redis.createClient();
  private getAsync = promisify(this.client.get).bind(this.client);
  private setAsync = promisify(this.client.set).bind(this.client);

  async get(key: string): Promise<string | null> {
    try {
      return await this.getAsync(key);
    } catch (error) {
      logError('CacheService - get', error);
      return null;
    }
  }

  async set(key: string, value: string): Promise<void> {
    try {
      await this.setAsync(key, value);
    } catch (error) {
      logError('CacheService - set', error);
    }
  }
}

export default new CacheService();