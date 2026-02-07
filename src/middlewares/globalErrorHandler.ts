import { Request, Response, NextFunction } from 'express';
import { config } from '../config/config';
import AppError from '../utils/AppError';

const globalErrorHandler = (
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Something went wrong';

  // Knex/Database errors
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = err.message;
  }

  const response = {
    success: false,
    message,
    errorDetails: config.nodeEnv === 'development' ? err : undefined,
    stack: config.nodeEnv === 'development' ? err.stack : undefined,
  };

  res.status(statusCode).json(response);
};

export default globalErrorHandler;
