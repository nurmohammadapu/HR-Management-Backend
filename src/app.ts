import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import path from 'path';
import { AuthRouter } from './modules/auth/auth.route';
import { EmployeeRouter } from './modules/employee/employee.route';
import { AttendanceRouter } from './modules/attendance/attendance.route';
import { ReportRouter } from './modules/report/report.route';
import globalErrorHandler from './middlewares/globalErrorHandler';
import notFound from './middlewares/notFound';

const app: Application = express();

// Middlewares
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static files (for uploaded photos)
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Health check route
app.get('/', (req: Request, res: Response) => {
  res.status(200).json({
    success: true,
    message: 'HR Management API is running',
  });
});

// API Routes
app.use('/api/auth', AuthRouter);
app.use('/api/employees', EmployeeRouter);
app.use('/api/attendance', AttendanceRouter);
app.use('/api/reports', ReportRouter);

// Error handlers
app.use(notFound);
app.use(globalErrorHandler);

export default app;
