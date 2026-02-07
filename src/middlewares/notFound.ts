import { Request, Response, NextFunction } from 'express';
import httpStatus from 'http-status';
import AppError from '../utils/AppError';

const notFound = (req: Request, res: Response, next: NextFunction) => {
  next(new AppError(httpStatus.NOT_FOUND, `Route ${req.originalUrl} not found`));
};

export default notFound;
