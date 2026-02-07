export interface IMonthlyAttendanceReport {
  employee_id: number;
  name: string;
  days_present: number;
  times_late: number;
}

export interface IReportQueryParams {
  month: string; // Format: YYYY-MM
  employee_id?: number;
}
