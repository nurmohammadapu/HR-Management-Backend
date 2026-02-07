import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { AttendanceService } from './attendance.service';

const getAllAttendance = catchAsync(async (req: Request, res: Response) => {
  const { page, limit, employee_id, date, from, to } = req.query;

  const result = await AttendanceService.getAllAttendance({
    page: page ? parseInt(page as string) : undefined,
    limit: limit ? parseInt(limit as string) : undefined,
    employee_id: employee_id ? parseInt(employee_id as string) : undefined,
    date: date as string,
    from: from as string,
    to: to as string,
  });

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Attendance records retrieved successfully',
    data: result.attendance,
    meta: result.meta,
  });
});

const getAttendanceById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const attendance = await AttendanceService.getAttendanceById(parseInt(id));

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Attendance record retrieved successfully',
    data: attendance,
  });
});

const createOrUpdateAttendance = catchAsync(async (req: Request, res: Response) => {
  const attendance = await AttendanceService.createOrUpdateAttendance(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Attendance recorded successfully',
    data: attendance,
  });
});

const updateAttendance = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  const attendance = await AttendanceService.updateAttendance(parseInt(id), req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Attendance updated successfully',
    data: attendance,
  });
});

const deleteAttendance = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;

  await AttendanceService.deleteAttendance(parseInt(id));

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Attendance deleted successfully',
    data: null,
  });
});

export const AttendanceController = {
  getAllAttendance,
  getAttendanceById,
  createOrUpdateAttendance,
  updateAttendance,
  deleteAttendance,
};
