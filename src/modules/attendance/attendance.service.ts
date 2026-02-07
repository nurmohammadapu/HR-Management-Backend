import httpStatus from 'http-status';
import db from '../../database/db';
import AppError from '../../utils/AppError';
import {
  IAttendance,
  IAttendanceWithEmployee,
  ICreateAttendancePayload,
  IUpdateAttendancePayload,
  IAttendanceQueryParams,
} from './attendance.interface';

const getAllAttendance = async (
  queryParams: IAttendanceQueryParams
): Promise<{
  attendance: IAttendanceWithEmployee[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}> => {
  const { page = 1, limit = 10, employee_id, date, from, to } = queryParams;
  const offset = (page - 1) * limit;

  let query = db('attendance')
    .leftJoin('employees', 'attendance.employee_id', 'employees.id')
    .select(
      'attendance.*',
      'employees.name as employee_name'
    );

  // Filter by employee_id
  if (employee_id) {
    query = query.where('attendance.employee_id', employee_id);
  }

  // Filter by specific date
  if (date) {
    query = query.where('attendance.date', date);
  }

  // Filter by date range
  if (from) {
    query = query.where('attendance.date', '>=', from);
  }
  if (to) {
    query = query.where('attendance.date', '<=', to);
  }

  // Get total count
  const totalResult = await query.clone().count('* as count').first();
  const total = parseInt(totalResult?.count as string) || 0;

  // Get paginated data
  const attendance = await query
    .orderBy('attendance.date', 'desc')
    .orderBy('attendance.check_in_time', 'desc')
    .limit(limit)
    .offset(offset);

  return {
    attendance,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

const getAttendanceById = async (id: number): Promise<IAttendanceWithEmployee> => {
  const attendance = await db('attendance')
    .leftJoin('employees', 'attendance.employee_id', 'employees.id')
    .select('attendance.*', 'employees.name as employee_name')
    .where('attendance.id', id)
    .first();

  if (!attendance) {
    throw new AppError(httpStatus.NOT_FOUND, 'Attendance record not found');
  }

  return attendance;
};

const createOrUpdateAttendance = async (
  payload: ICreateAttendancePayload
): Promise<IAttendance> => {
  const { employee_id, date, check_in_time } = payload;

  // Check if employee exists
  const employee = await db('employees').where({ id: employee_id }).whereNull('deleted_at').first();
  if (!employee) {
    throw new AppError(httpStatus.NOT_FOUND, 'Employee not found');
  }

  // Check if attendance already exists for this employee on this date
  const existingAttendance = await db('attendance')
    .where({ employee_id, date })
    .first();

  if (existingAttendance) {
    // Update existing record
    const [updatedAttendance] = await db('attendance')
      .where({ employee_id, date })
      .update({
        check_in_time,
        updated_at: new Date().toISOString(),
      })
      .returning('*');

    return updatedAttendance;
  } else {
    // Create new record
    const [newAttendance] = await db('attendance')
      .insert({
        employee_id,
        date,
        check_in_time,
      })
      .returning('*');

    return newAttendance;
  }
};

const updateAttendance = async (
  id: number,
  payload: IUpdateAttendancePayload
): Promise<IAttendance> => {
  // Check if attendance exists
  await getAttendanceById(id);

  // If employee_id is being updated, check if employee exists
  if (payload.employee_id) {
    const employee = await db('employees')
      .where({ id: payload.employee_id })
      .whereNull('deleted_at')
      .first();
    if (!employee) {
      throw new AppError(httpStatus.NOT_FOUND, 'Employee not found');
    }
  }

  const updateData = {
    ...payload,
    updated_at: new Date().toISOString(),
  };

  const [updatedAttendance] = await db('attendance')
    .where({ id })
    .update(updateData)
    .returning('*');

  return updatedAttendance;
};

const deleteAttendance = async (id: number): Promise<void> => {
  // Check if attendance exists
  await getAttendanceById(id);

  await db('attendance').where({ id }).delete();
};

export const AttendanceService = {
  getAllAttendance,
  getAttendanceById,
  createOrUpdateAttendance,
  updateAttendance,
  deleteAttendance,
};
