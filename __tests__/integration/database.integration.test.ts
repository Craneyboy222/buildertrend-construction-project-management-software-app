import request from 'supertest';
import app from '../src/app';
import { connectToDatabase, closeDatabaseConnection } from '../src/database';

describe('Database Integration Tests', () => {
  beforeAll(async () => {
    await connectToDatabase();
  });

  afterAll(async () => {
    await closeDatabaseConnection();
  });

  it('should fetch all projects', async () => {
    const response = await request(app).get('/api/projects');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('should create a new task', async () => {
    const projectId = 1; // Assume a project with ID 1 exists
    const response = await request(app).post(`/api/projects/${projectId}/tasks`).send({ name: 'New Task', description: 'Task Description', assigned_to: 1, start_date: new Date(), end_date: new Date(), status: 'pending' });
    expect(response.status).toBe(201);
    expect(response.body.name).toBe('New Task');
  });

  // Additional integration tests for other endpoints...
});