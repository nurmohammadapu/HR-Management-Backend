import { Router } from 'express';
import { ReportController } from './report.controller';
import authenticate from '../../middlewares/authenticate';
import { Request, Response, NextFunction } from 'express';
import Joi from 'joi';
import httpStatus from 'http-status';
import AppError from '../../utils/AppError';

const router = Router();

// Query validation middleware for monthly attendance report
const validateMonthlyReportQuery = (req: Request, res: Response, next: NextFunction) => {
  const schema = Joi.object({
    month: Joi.string()
      .pattern(/^\d{4}-(0[1-9]|1[0-2])$/)
      .required()
      .messages({
        'any.required': 'Month is required',
        'string.pattern.base': 'Month must be in YYYY-MM format (e.g., 2025-08)',
      }),
    employee_id: Joi.number().integer().positive().optional(),
  });

  const { error } = schema.validate(req.query, { abortEarly: false });

  if (error) {
    const errorMessage = error.details.map((detail) => detail.message).join(', ');
    return next(new AppError(httpStatus.BAD_REQUEST, errorMessage));
  }

  next();
};

// All report routes require authentication
router.use(authenticate);

router.get(
  '/attendance',
  validateMonthlyReportQuery,
  ReportController.getMonthlyAttendanceReport
);

export const ReportRouter = router;
