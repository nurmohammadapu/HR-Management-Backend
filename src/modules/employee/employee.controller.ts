import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { EmployeeService } from './employee.service';

const getAllEmployees = catchAsync(async (req: Request, res: Response) => {
  const { page, limit, search } = req.query;

  const result = await EmployeeService.getAllEmployees({
    page: page ? parseInt(page as string) : undefined,
    limit: limit ? parseInt(limit as string) : undefined,
    search: search as string,
  });

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Employees retrieved successfully',
    data: result.employees,
    meta: result.meta,
  });
});

const getEmployeeById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const employee = await EmployeeService.getEmployeeById(parseInt(id));

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Employee retrieved successfully',
    data: employee,
  });
});

const createEmployee = catchAsync(async (req: Request, res: Response) => {
  const payload = {
    ...req.body,
    photo: req.file,
  };

  const employee = await EmployeeService.createEmployee(payload);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'Employee created successfully',
    data: employee,
  });
});

const updateEmployee = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const payload = {
    ...req.body,
    photo: req.file,
  };

  const employee = await EmployeeService.updateEmployee(parseInt(id), payload);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Employee updated successfully',
    data: employee,
  });
});

const deleteEmployee = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  await EmployeeService.deleteEmployee(parseInt(id));

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Employee deleted successfully',
    data: null,
  });
});

export const EmployeeController = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
