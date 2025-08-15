import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Project, Task, Document, Message, TimeEntry, Bid, Subcontractor, Report } from '../models';
import { logger } from '../utils/logger';

class ProductService {
  async getProjects(req: Request, res: Response) {
    try {
      const projects = await Project.findAll();
      res.json(projects);
    } catch (error) {
      logger.error('Error fetching projects: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async createProject(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { name, description, start_date, end_date, budget, status } = req.body;
      const newProject = await Project.create({ name, description, start_date, end_date, budget, status });
      res.status(201).json(newProject);
    } catch (error) {
      logger.error('Error creating project: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateProject(req: Request, res: Response) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const projectId = req.params.id;
      const { name, description, start_date, end_date, budget, status } = req.body;
      const updatedProject = await Project.update({ name, description, start_date, end_date, budget, status }, { where: { id: projectId } });
      if (updatedProject[0] === 0) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.json({ message: 'Project updated successfully' });
    } catch (error) {
      logger.error('Error updating project: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async deleteProject(req: Request, res: Response) {
    try {
      const projectId = req.params.id;
      const deletedProject = await Project.destroy({ where: { id: projectId } });
      if (!deletedProject) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.json({ message: 'Project deleted successfully' });
    } catch (error) {
      logger.error('Error deleting project: ', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Similar methods can be added for Task, Document, Message, TimeEntry, Bid, Subcontractor, Report

  // Example: getTasks, createTask, updateTask, deleteTask
}

export default new ProductService();