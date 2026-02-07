import Joi from 'joi';

export const createAttendanceSchema = Joi.object({
  employee_id: Joi.number().integer().positive().required().messages({
    'any.required': 'Employee ID is required',
    'number.positive': 'Employee ID must be a positive number',
  }),
  date: Joi.date().iso().required().messages({
    'any.required': 'Date is required',
    'date.format': 'Date must be in YYYY-MM-DD format',
  }),
  check_in_time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .required()
    .messages({
      'any.required': 'Check-in time is required',
      'string.pattern.base': 'Check-in time must be in HH:MM:SS format (e.g., 09:30:00)',
    }),
});

export const updateAttendanceSchema = Joi.object({
  employee_id: Joi.number().integer().positive().optional(),
  date: Joi.date().iso().optional(),
  check_in_time: Joi.string()
    .pattern(/^([01]\d|2[0-3]):([0-5]\d):([0-5]\d)$/)
    .optional(),
}).min(1); // At least one field must be provided
