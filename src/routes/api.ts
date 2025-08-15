import { Router } from 'express';
import authMiddleware from '../middleware/auth';

const router = Router();

// Example route with authentication middleware
router.get('/projects', authMiddleware, (req, res) => {
  res.json({ message: 'List of projects' });
});

// Define more API endpoints here

export default router;