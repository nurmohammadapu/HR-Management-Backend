import { Request, Response } from 'express';
import httpStatus from 'http-status';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { ReportService } from './report.service';

const getMonthlyAttendanceReport = catchAsync(async (req: Request, res: Response) => {
  const { month, employee_id } = req.query;

  const report = await ReportService.getMonthlyAttendanceReport({
    month: month as string,
    employee_id: employee_id ? parseInt(employee_id as string) : undefined,
  });

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Monthly attendance report generated successfully',
    data: report,
  });
});

export const ReportController = {
  getMonthlyAttendanceReport,
};
