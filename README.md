# HR Management Backend API

A comprehensive HR Management System built with Node.js, TypeScript, Express, and PostgreSQL. This system allows HR users to manage employees and track daily attendance with monthly reporting capabilities.

## 🚀 Features

- **Authentication**: JWT-based authentication for HR users
- **Employee Management**: Full CRUD operations for employee records
- **Photo Upload**: Support for employee photo uploads
- **Attendance Tracking**: Daily check-in recording with duplicate prevention
- **Monthly Reports**: Attendance summary with late arrival tracking
- **Search & Filter**: Advanced query capabilities
- **Pagination**: Efficient data retrieval for large datasets
- **Soft Delete**: Non-destructive employee removal
- **Input Validation**: Comprehensive validation using Joi
- **Error Handling**: Centralized error handling
- **TypeScript**: Full type safety throughout the application

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## 🛠️ Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd hr-management-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit the `.env` file with your configurations:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hr_management
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
JWT_REFRESH_SECRET=your_super_secret_refresh_key_here_change_in_production
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Upload Configuration
UPLOAD_PATH=uploads
MAX_FILE_SIZE=5242880

# Bcrypt Configuration
BCRYPT_SALT_ROUNDS=10
```

### 4. Database Setup

Create a PostgreSQL database:

```sql
CREATE DATABASE hr_management;
```

### 5. Run Migrations

```bash
npm run migrate:latest
```

### 6. Seed Database (Optional)

This will create default HR users:
- Email: `admin@hr.com`, Password: `password123`
- Email: `hr@company.com`, Password: `password123`

```bash
npm run seed:run
```

## 🏃‍♂️ Running the Application

### Development Mode

```bash
npm run dev
```

### Production Build

```bash
npm run build
npm start
```

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication

#### 1. Login
```http
POST /auth/login
Content-Type: application/json

{
  "email": "admin@hr.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "email": "admin@hr.com",
      "name": "Admin User"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

### Employees

All employee endpoints require authentication. Include the JWT token in the Authorization header:
```
Authorization: Bearer <your_token>
```

#### 1. Get All Employees
```http
GET /employees?page=1&limit=10&search=john
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search by employee name

**Response:**
```json
{
  "success": true,
  "message": "Employees retrieved successfully",
  "data": [...],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

#### 2. Get Employee by ID
```http
GET /employees/1
```

#### 3. Create Employee
```http
POST /employees
Content-Type: multipart/form-data

{
  "name": "John Doe",
  "age": 30,
  "designation": "Software Engineer",
  "hiring_date": "2025-01-15",
  "date_of_birth": "1995-05-20",
  "salary": 50000.00,
  "photo": <file>
}
```

#### 4. Update Employee
```http
PUT /employees/1
Content-Type: multipart/form-data

{
  "name": "John Smith",
  "salary": 55000.00,
  "photo": <file>
}
```

#### 5. Delete Employee (Soft Delete)
```http
DELETE /employees/1
```

### Attendance

All attendance endpoints require authentication.

#### 1. Get All Attendance Records
```http
GET /attendance?page=1&limit=10&employee_id=1&from=2025-08-01&to=2025-08-31
```

**Query Parameters:**
- `page` (optional): Page number
- `limit` (optional): Items per page
- `employee_id` (optional): Filter by employee
- `date` (optional): Filter by specific date
- `from` (optional): Start date for range
- `to` (optional): End date for range

#### 2. Get Attendance by ID
```http
GET /attendance/1
```

#### 3. Create or Update Attendance
```http
POST /attendance
Content-Type: application/json

{
  "employee_id": 1,
  "date": "2025-08-15",
  "check_in_time": "09:30:00"
}
```

**Note:** If attendance already exists for the employee on that date, it will be updated instead of creating a duplicate.

#### 4. Update Attendance
```http
PUT /attendance/1
Content-Type: application/json

{
  "check_in_time": "09:45:00"
}
```

#### 5. Delete Attendance
```http
DELETE /attendance/1
```

### Reports

#### Monthly Attendance Report
```http
GET /reports/attendance?month=2025-08&employee_id=1
```

**Query Parameters:**
- `month` (required): Month in YYYY-MM format
- `employee_id` (optional): Filter by specific employee

**Response:**
```json
{
  "success": true,
  "message": "Monthly attendance report generated successfully",
  "data": [
    {
      "employee_id": 1,
      "name": "John Doe",
      "days_present": 22,
      "times_late": 3
    }
  ]
}
```

**Late Definition:** Check-in time after 09:45:00 is considered late.

## 📁 Project Structure

```
hr-management-backend/
├── src/
│   ├── config/
│   │   ├── config.ts              # Environment configuration
│   │   └── knexfile.ts            # Knex configuration
│   ├── database/
│   │   ├── db.ts                  # Database connection
│   │   ├── migrations/            # Database migrations
│   │   │   ├── 20250101000001_create_hr_users_table.ts
│   │   │   ├── 20250101000002_create_employees_table.ts
│   │   │   └── 20250101000003_create_attendance_table.ts
│   │   └── seeds/                 # Database seeds
│   │       └── 01_hr_users.ts
│   ├── middlewares/
│   │   ├── authenticate.ts        # JWT authentication
│   │   ├── validateData.ts        # Input validation
│   │   ├── upload.ts              # File upload handling
│   │   ├── globalErrorHandler.ts # Error handling
│   │   └── notFound.ts            # 404 handler
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.interface.ts
│   │   │   ├── auth.validation.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.controller.ts
│   │   │   └── auth.route.ts
│   │   ├── employee/
│   │   │   ├── employee.interface.ts
│   │   │   ├── employee.validation.ts
│   │   │   ├── employee.service.ts
│   │   │   ├── employee.controller.ts
│   │   │   └── employee.route.ts
│   │   ├── attendance/
│   │   │   ├── attendance.interface.ts
│   │   │   ├── attendance.validation.ts
│   │   │   ├── attendance.service.ts
│   │   │   ├── attendance.controller.ts
│   │   │   └── attendance.route.ts
│   │   └── report/
│   │       ├── report.interface.ts
│   │       ├── report.validation.ts
│   │       ├── report.service.ts
│   │       ├── report.controller.ts
│   │       └── report.route.ts
│   ├── utils/
│   │   ├── AppError.ts            # Custom error class
│   │   ├── catchAsync.ts          # Async error wrapper
│   │   └── sendResponse.ts        # Response formatter
│   ├── app.ts                     # Express app setup
│   └── server.ts                  # Server entry point
├── uploads/                       # Uploaded photos directory
├── .env                           # Environment variables (not in git)
├── .env.example                   # Environment template
├── .gitignore
├── .eslintrc.js                   # ESLint configuration
├── .prettierrc                    # Prettier configuration
├── package.json
├── tsconfig.json                  # TypeScript configuration
└── README.md
```

## 🗄️ Database Schema

### hr_users
```sql
id              SERIAL PRIMARY KEY
email           VARCHAR(255) UNIQUE NOT NULL
password_hash   VARCHAR(255) NOT NULL
name            VARCHAR(255) NOT NULL
created_at      TIMESTAMP DEFAULT NOW()
updated_at      TIMESTAMP DEFAULT NOW()
```

### employees
```sql
id              SERIAL PRIMARY KEY
name            VARCHAR(255) NOT NULL
age             INTEGER NOT NULL
designation     VARCHAR(255) NOT NULL
hiring_date     DATE NOT NULL
date_of_birth   DATE NOT NULL
salary          DECIMAL(12,2) NOT NULL
photo_path      VARCHAR(500)
created_at      TIMESTAMP DEFAULT NOW()
updated_at      TIMESTAMP DEFAULT NOW()
deleted_at      TIMESTAMP
```

### attendance
```sql
id              SERIAL PRIMARY KEY
employee_id     INTEGER REFERENCES employees(id) ON DELETE CASCADE
date            DATE NOT NULL
check_in_time   TIME NOT NULL
created_at      TIMESTAMP DEFAULT NOW()
updated_at      TIMESTAMP DEFAULT NOW()

UNIQUE(employee_id, date)
```

## 🧪 Testing the API

You can test the API using tools like:
- Postman
- Insomnia
- cURL
- Thunder Client (VS Code extension)

### Example cURL Commands

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@hr.com","password":"password123"}'
```

**Create Employee:**
```bash
curl -X POST http://localhost:5000/api/employees \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "name=John Doe" \
  -F "age=30" \
  -F "designation=Developer" \
  -F "hiring_date=2025-01-15" \
  -F "date_of_birth=1995-05-20" \
  -F "salary=50000" \
  -F "photo=@/path/to/photo.jpg"
```

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Input validation on all endpoints
- File upload restrictions (size, type)
- SQL injection prevention through Knex parameterization
- CORS protection
- Helmet security headers

## 🐛 Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message here",
  "errorDetails": { ... }  // Only in development
}
```

## 📝 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors
npm run format       # Format code with Prettier
npm run migrate:latest    # Run migrations
npm run migrate:rollback  # Rollback last migration
npm run seed:run     # Run seeds
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

Nur Mohammad Apu

## 🙏 Acknowledgments

- Express.js
- TypeScript
- Knex.js
- PostgreSQL
- JWT
