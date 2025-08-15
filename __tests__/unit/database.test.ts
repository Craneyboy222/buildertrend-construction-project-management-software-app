import { connectToDatabase, closeDatabaseConnection } from '../src/database';
import { User, Project, Task, Document, Message, TimeEntry, Bid, Subcontractor, Report } from '../src/models';

describe('Database Unit Tests', () => {
  beforeAll(async () => {
    await connectToDatabase();
  });

  afterAll(async () => {
    await closeDatabaseConnection();
  });

  it('should create a new user', async () => {
    const user = new User({ name: 'Test User', email: 'test@example.com', password: 'password', role: 'admin' });
    await user.save();
    const foundUser = await User.findOne({ where: { email: 'test@example.com' } });
    expect(foundUser).not.toBeNull();
    expect(foundUser.name).toBe('Test User');
  });

  it('should create a new project', async () => {
    const project = new Project({ name: 'Test Project', description: 'Project Description', start_date: new Date(), end_date: new Date(), budget: 1000, status: 'active' });
    await project.save();
    const foundProject = await Project.findOne({ where: { name: 'Test Project' } });
    expect(foundProject).not.toBeNull();
    expect(foundProject.description).toBe('Project Description');
  });

  // Additional unit tests for other models...
});