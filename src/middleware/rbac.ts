import { Request, Response, NextFunction } from 'express';

// Define roles and permissions
const rolesPermissions = {
  'admin': ['*'],
  'project_manager': ['GET /api/projects', 'POST /api/projects', 'GET /api/projects/:id', 'PUT /api/projects/:id', 'DELETE /api/projects/:id'],
  'team_member': ['GET /api/projects', 'GET /api/projects/:id', 'GET /api/projects/:id/tasks', 'POST /api/projects/:id/tasks'],
  // Add other roles and their permissions
};

// Middleware for role-based access control
export function rbacMiddleware(requiredPermission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;
    const permissions = rolesPermissions[userRole];

    if (permissions.includes('*') || permissions.includes(requiredPermission)) {
      next();
    } else {
      res.status(403).json({ message: 'Forbidden: You do not have access to this resource.' });
    }
  };
}
