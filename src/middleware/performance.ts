/* Performance middleware */
import { Request, Response, NextFunction } from 'express';
import { performance } from 'perf_hooks';

export const performanceLogger = (req: Request, res: Response, next: NextFunction) => {
  const start = performance.now();
  res.on('finish', () => {
    const duration = performance.now() - start;
    console.log(`${req.method} ${req.originalUrl} took ${duration}ms`);
  });
  next();
};