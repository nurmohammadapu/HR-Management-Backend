export interface IEmployee {
  id: number;
  name: string;
  age: number;
  designation: string;
  hiring_date: string;
  date_of_birth: string;
  salary: number;
  photo_path?: string | null;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string | null;
}

export interface ICreateEmployeePayload {
  name: string;
  age: number;
  designation: string;
  hiring_date: string;
  date_of_birth: string;
  salary: number;
  photo?: Express.Multer.File;
}

export interface IUpdateEmployeePayload {
  name?: string;
  age?: number;
  designation?: string;
  hiring_date?: string;
  date_of_birth?: string;
  salary?: number;
  photo?: Express.Multer.File;
}

export interface IEmployeeQueryParams {
  page?: number;
  limit?: number;
  search?: string;
}
