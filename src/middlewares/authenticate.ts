import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import httpStatus from 'http-status';
import AppError from '../utils/AppError';
import { config } from '../config/config';
import { IAuthUser } from '../modules/auth/auth.interface';

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: IAuthUser;
    }
  }
}

const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError(httpStatus.UNAUTHORIZED, 'No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify token
    const decoded = jwt.verify(token, config.jwt.secret) as IAuthUser;

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    if (error instanceof jwt.JsonWebTokenError) {
      return next(new AppError(httpStatus.UNAUTHORIZED, 'Invalid token'));
    }
    if (error instanceof jwt.TokenExpiredError) {
      return next(new AppError(httpStatus.UNAUTHORIZED, 'Token expired'));
    }
    next(error);
  }
};

export default authenticate;
