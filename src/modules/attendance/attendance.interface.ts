export interface IAttendance {
  id: number;
  employee_id: number;
  date: string;
  check_in_time: string;
  created_at?: string;
  updated_at?: string;
}

export interface ICreateAttendancePayload {
  employee_id: number;
  date: string;
  check_in_time: string;
}

export interface IUpdateAttendancePayload {
  employee_id?: number;
  date?: string;
  check_in_time?: string;
}

export interface IAttendanceQueryParams {
  page?: number;
  limit?: number;
  employee_id?: number;
  date?: string;
  from?: string;
  to?: string;
}

export interface IAttendanceWithEmployee extends IAttendance {
  employee_name?: string;
}
