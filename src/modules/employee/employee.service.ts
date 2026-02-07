import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';
import db from '../../database/db';
import AppError from '../../utils/AppError';
import {
  IEmployee,
  ICreateEmployeePayload,
  IUpdateEmployeePayload,
  IEmployeeQueryParams,
} from './employee.interface';

const getAllEmployees = async (
  queryParams: IEmployeeQueryParams
): Promise<{ employees: IEmployee[]; meta: { page: number; limit: number; total: number; totalPages: number } }> => {
  const { page = 1, limit = 10, search } = queryParams;
  const offset = (page - 1) * limit;

  let query = db('employees').whereNull('deleted_at');

  // Search by name
  if (search) {
    query = query.where('name', 'ilike', `%${search}%`);
  }

  // Get total count
  const totalResult = await query.clone().count('* as count').first();
  const total = parseInt(totalResult?.count as string) || 0;

  // Get paginated data
  const employees = await query
    .select('*')
    .orderBy('created_at', 'desc')
    .limit(limit)
    .offset(offset);

  return {
    employees,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getEmployeeById = async (id: number): Promise<IEmployee> => {
  const employee = await db('employees').where({ id }).whereNull('deleted_at').first();

  if (!employee) {
    throw new AppError(httpStatus.NOT_FOUND, 'Employee not found');
  }

  return employee;
};

const createEmployee = async (payload: ICreateEmployeePayload): Promise<IEmployee> => {
  const employeeData: Partial<IEmployee> = {
    name: payload.name,
    age: payload.age,
    designation: payload.designation,
    hiring_date: payload.hiring_date,
    date_of_birth: payload.date_of_birth,
    salary: payload.salary,
    photo_path: payload.photo ? payload.photo.filename : null,
  };

  const [employee] = await db('employees').insert(employeeData).returning('*');

  return employee;
};

const updateEmployee = async (
  id: number,
  payload: IUpdateEmployeePayload
): Promise<IEmployee> => {
  // Check if employee exists
  const existingEmployee = await getEmployeeById(id);

  const updateData: Partial<IEmployee> = {
    ...payload,
    updated_at: new Date().toISOString(),
  };

  // Handle photo update
  if (payload.photo) {
    // Delete old photo if exists
    if (existingEmployee.photo_path) {
      const oldPhotoPath = path.join(process.cwd(), 'uploads', existingEmployee.photo_path);
      if (fs.existsSync(oldPhotoPath)) {
        fs.unlinkSync(oldPhotoPath);
      }
    }
    updateData.photo_path = payload.photo.filename;
  }

  const [updatedEmployee] = await db('employees')
    .where({ id })
    .update(updateData)
    .returning('*');

  return updatedEmployee;
};

const deleteEmployee = async (id: number): Promise<void> => {
  // Check if employee exists
  await getEmployeeById(id);

  // Soft delete
  await db('employees').where({ id }).update({ deleted_at: new Date().toISOString() });
};

export const EmployeeService = {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};
