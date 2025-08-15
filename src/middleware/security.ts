import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import bcrypt from 'bcrypt';
import { auditLogger } from '../utils/auditLogger';

// Rate limiting middleware
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later'
});

// Configure CORS
const corsOptions = {
  origin: 'https://your-allowed-origin.com', // Update with your front-end origin
  optionsSuccessStatus: 200
};

// Password hashing function
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
}

// Middleware for input validation
export function validateInput(req: Request, res: Response, next: NextFunction) {
  // Implement comprehensive input validation
  // Example: Check if required fields are present
  // Sanitize inputs as needed
  next();
}

// Security headers middleware
function securityHeaders(req: Request, res: Response, next: NextFunction) {
  helmet()(req, res, next);
}

// Middleware for session timeout
function sessionTimeout(req: Request, res: Response, next: NextFunction) {
  req.session.cookie.maxAge = 30 * 60 * 1000; // 30 minutes session timeout
  next();
}

// Middleware for audit logging
function auditLog(req: Request, res: Response, next: NextFunction) {
  auditLogger.log({
    method: req.method,
    path: req.path,
    user: req.user ? req.user.id : 'anonymous',
    timestamp: new Date().toISOString()
  });
  next();
}

// Export all security middleware
export default [
  limiter,
  cors(corsOptions),
  securityHeaders,
  validateInput,
  sessionTimeout,
  auditLog
];
