import Joi from 'joi';

export const createEmployeeSchema = Joi.object({
  name: Joi.string().min(2).max(255).required().messages({
    'string.min': 'Name must be at least 2 characters long',
    'any.required': 'Name is required',
  }),
  age: Joi.number().integer().min(18).max(100).required().messages({
    'number.min': 'Age must be at least 18',
    'number.max': 'Age must not exceed 100',
    'any.required': 'Age is required',
  }),
  designation: Joi.string().min(2).max(255).required().messages({
    'any.required': 'Designation is required',
  }),
  hiring_date: Joi.date().iso().required().messages({
    'any.required': 'Hiring date is required',
    'date.format': 'Hiring date must be in YYYY-MM-DD format',
  }),
  date_of_birth: Joi.date().iso().max('now').required().messages({
    'any.required': 'Date of birth is required',
    'date.max': 'Date of birth cannot be in the future',
  }),
  salary: Joi.number().positive().precision(2).required().messages({
    'number.positive': 'Salary must be a positive number',
    'any.required': 'Salary is required',
  }),
});

export const updateEmployeeSchema = Joi.object({
  name: Joi.string().min(2).max(255).optional(),
  age: Joi.number().integer().min(18).max(100).optional(),
  designation: Joi.string().min(2).max(255).optional(),
  hiring_date: Joi.date().iso().optional(),
  date_of_birth: Joi.date().iso().max('now').optional(),
  salary: Joi.number().positive().precision(2).optional(),
}).min(1); // At least one field must be provided
