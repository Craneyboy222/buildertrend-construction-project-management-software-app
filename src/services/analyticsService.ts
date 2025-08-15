import { Projects, TimeEntries } from '../models';
import { logError } from '../utils/logger';

/* Analytics service with data tracking */
class AnalyticsService {
  async getProjectAnalytics(projectId: number) {
    try {
      const project = await Projects.findByPk(projectId);
      if (!project) {
        throw new Error('Project not found');
      }
      const timeEntries = await TimeEntries.findAll({ where: { project_id: projectId } });
      const totalHours = timeEntries.reduce((sum, entry) => sum + entry.hours, 0);
      const analyticsData = {
        projectName: project.name,
        totalHours,
        budget: project.budget
      };
      return analyticsData;
    } catch (error) {
      logError('AnalyticsService - getProjectAnalytics', error);
      throw error;
    }
  }
}

export default new AnalyticsService();