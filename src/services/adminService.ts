import { Request, Response, NextFunction } from 'express';
import { Users } from '../models';
import { logError } from '../utils/logger';

/* Admin business logic with role-based access */
class AdminService {
  async getUsers(req: Request, res: Response, next: NextFunction) {
    try {
      const users = await Users.findAll();
      res.status(200).json(users);
    } catch (error) {
      logError('AdminService - getUsers', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  async updateUserRole(req: Request, res: Response, next: NextFunction) {
    const { userId, role } = req.body;
    try {
      const user = await Users.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      user.role = role;
      await user.save();
      res.status(200).json({ message: 'User role updated successfully' });
    } catch (error) {
      logError('AdminService - updateUserRole', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new AdminService();