import { Pool } from 'pg';

abstract class BaseRepository<T> {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  abstract findById(id: number): Promise<T | null>;

  abstract create(entity: T): Promise<T>;

  abstract update(entity: T): Promise<T>;

  abstract delete(id: number): Promise<void>;
}

export default BaseRepository;