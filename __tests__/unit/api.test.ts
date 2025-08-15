import axios from 'axios';
import { getProjects } from '../services/api';

jest.test('axios');

describe('API Unit Tests', () => {
  test('should fetch projects list', async () => {
    axios.get.testResolvedValue({ data: [{ id: 1, name: 'Project A' }] });
    const projects = await getProjects();
    expect(projects).toHaveLength(1);
    expect(projects[0]).toHaveProperty('name', 'Project A');
  });
});