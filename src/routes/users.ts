import express, { Request, Response, NextFunction } from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, authorizeRoles } from '../middleware/auth';
import { logger } from '../middleware/logger';

const router = express.Router();
const prisma = new PrismaClient();

// Helper function to send validation errors
const sendValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Register a new user
router.post(
  '/register',
  [
    body('name').isString().notEmpty(),
    body('email').isEmail(),
    body('password').isLength({ min: 6 })
  ],
  sendValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { name, email, password } = req.body;
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = await prisma.user.create({
        data: { name, email, password: hashedPassword, role: 'user' }
      });
      res.status(201).json({ userId: newUser.id });
    } catch (error) {
      logger.error('Error registering user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Authenticate user and get token
router.post(
  '/login',
  [
    body('email').isEmail(),
    body('password').exists()
  ],
  sendValidationErrors,
  async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });
      if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });
      res.json({ token });
    } catch (error) {
      logger.error('Error logging in:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Get all users (Admin only)
router.get(
  '/',
  authenticateToken,
  authorizeRoles('admin'),
  async (req: Request, res: Response) => {
    try {
      const users = await prisma.user.findMany();
      res.json(users);
    } catch (error) {
      logger.error('Error fetching users:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Update user details
router.put(
  '/:id',
  authenticateToken,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { name, email, role } = req.body;
      const user = await prisma.user.findUnique({ where: { id: Number(id) } });
      if (!user) return res.status(404).json({ error: 'User not found' });

      // Only admin or the user can update their own details
      if (req.user.role !== 'admin' && req.user.userId !== user.id) {
        return res.status(403).json({ error: 'Forbidden' });
      }

      const updatedUser = await prisma.user.update({
        where: { id: Number(id) },
        data: { name, email, role }
      });
      res.json(updatedUser);
    } catch (error) {
      logger.error('Error updating user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Delete a user
router.delete(
  '/:id',
  authenticateToken,
  authorizeRoles('admin'),
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      await prisma.user.delete({ where: { id: Number(id) } });
      res.status(204).send();
    } catch (error) {
      logger.error('Error deleting user:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
