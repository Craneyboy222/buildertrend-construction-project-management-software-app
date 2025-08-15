import { User, Project } from '../src/models';

export const createUserFixture = async () => {
  return User.create({
    name: 'Fixture User',
    email: 'fixture@example.com',
    password: 'password',
    role: 'user',
  });
};

export const createProjectFixture = async () => {
  return Project.create({
    name: 'Fixture Project',
    description: 'Fixture Description',
    start_date: new Date(),
    end_date: new Date(),
    budget: 1000,
    status: 'active',
  });
};