import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import { verifyAdminToken } from '../middleware/auth';
import { handleErrors } from '../middleware/errorHandler';
import { createLogger } from '../utils/logger';
import { getAdminProjects, createProject, updateProject, deleteProject } from '../controllers/adminController';

const router = express.Router();
const logger = createLogger('adminRoutes');

// Middleware to verify admin token
router.use(verifyAdminToken);

// Route to get all projects for admin
router.get('/projects', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const projects = await getAdminProjects();
    res.status(200).json(projects);
  } catch (error) {
    logger.error('Error fetching projects: ', error);
    next(error);
  }
});

// Route to create a new project
router.post('/projects', [
  check('name').isString().notEmpty(),
  check('description').isString().optional(),
  check('start_date').isISO8601().optional(),
  check('end_date').isISO8601().optional(),
  check('budget').isNumeric().optional(),
  check('status').isString().optional()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const project = await createProject(req.body);
    res.status(201).json(project);
  } catch (error) {
    logger.error('Error creating project: ', error);
    next(error);
  }
});

// Route to update a project
router.put('/projects/:id', [
  check('id').isInt(),
  check('name').isString().optional(),
  check('description').isString().optional(),
  check('start_date').isISO8601().optional(),
  check('end_date').isISO8601().optional(),
  check('budget').isNumeric().optional(),
  check('status').isString().optional()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const updatedProject = await updateProject(req.params.id, req.body);
    res.status(200).json(updatedProject);
  } catch (error) {
    logger.error('Error updating project: ', error);
    next(error);
  }
});

// Route to delete a project
router.delete('/projects/:id', [
  check('id').isInt()
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    await deleteProject(req.params.id);
    res.status(204).send();
  } catch (error) {
    logger.error('Error deleting project: ', error);
    next(error);
  }
});

// Error handling middleware
router.use(handleErrors);

export default router;
