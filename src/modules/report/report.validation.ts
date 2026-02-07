import Joi from 'joi';

export const monthlyAttendanceReportSchema = Joi.object({
  month: Joi.string()
    .pattern(/^\d{4}-(0[1-9]|1[0-2])$/)
    .required()
    .messages({
      'any.required': 'Month is required',
      'string.pattern.base': 'Month must be in YYYY-MM format (e.g., 2025-08)',
    }),
  employee_id: Joi.number().integer().positive().optional(),
});
