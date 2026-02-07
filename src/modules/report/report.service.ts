import httpStatus from 'http-status';
import db from '../../database/db';
import AppError from '../../utils/AppError';
import { IMonthlyAttendanceReport, IReportQueryParams } from './report.interface';

const getMonthlyAttendanceReport = async (
  queryParams: IReportQueryParams
): Promise<IMonthlyAttendanceReport[]> => {
  const { month, employee_id } = queryParams;

  if (!month) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Month parameter is required (format: YYYY-MM)');
  }

  // Validate month format
  const monthRegex = /^\d{4}-(0[1-9]|1[0-2])$/;
  if (!monthRegex.test(month)) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Invalid month format. Use YYYY-MM (e.g., 2025-08)');
  }

  // Calculate date range for the month
  const startDate = `${month}-01`;
  const endDate = new Date(parseInt(month.split('-')[0]), parseInt(month.split('-')[1]), 0)
    .toISOString()
    .split('T')[0];

  let query = db('employees')
    .leftJoin('attendance', function () {
      this.on('employees.id', '=', 'attendance.employee_id')
        .andOn(db.raw('attendance.date >= ?', [startDate]))
        .andOn(db.raw('attendance.date <= ?', [endDate]));
    })
    .select(
      'employees.id as employee_id',
      'employees.name',
      db.raw('COUNT(DISTINCT attendance.date) as days_present'),
      db.raw(
        "COUNT(CASE WHEN attendance.check_in_time > '09:45:00' THEN 1 END) as times_late"
      )
    )
    .whereNull('employees.deleted_at')
    .groupBy('employees.id', 'employees.name')
    .orderBy('employees.name');

  // Filter by specific employee if provided
  if (employee_id) {
    query = query.where('employees.id', employee_id);
  }

  const report = await query;

  // Convert count strings to numbers
  const formattedReport = report.map((item: any) => ({
    employee_id: item.employee_id,
    name: item.name,
    days_present: parseInt(item.days_present) || 0,
    times_late: parseInt(item.times_late) || 0,
  }));

  return formattedReport;
};

export const ReportService = {
  getMonthlyAttendanceReport,
};
