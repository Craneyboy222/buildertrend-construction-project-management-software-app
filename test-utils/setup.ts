import { connectToDatabase, closeDatabaseConnection } from '../src/database';

beforeAll(async () => {
  await connectToDatabase();
});

afterAll(async () => {
  await closeDatabaseConnection();
});