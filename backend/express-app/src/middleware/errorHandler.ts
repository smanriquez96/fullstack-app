import type { NextFunction, Request, Response } from 'express';
import { logger } from '../lib';

export interface AppError extends Error {
  statusCode?: number;
  status?: string;
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = err.statusCode ?? 500;
  const status = err.status ?? 'error';

  // Log the error
  if (statusCode >= 500) {
    logger.error('Server error:', {
      error: err.message,
      stack: err.stack,
      statusCode,
    });
  } else {
    logger.warn('Client error:', {
      error: err.message,
      statusCode,
    });
  }

  res.status(statusCode).json({
    status,
    message: err.message ?? 'Internal server error',
    ...(process.env['NODE_ENV'] === 'development' && { stack: err.stack }),
  });
};
