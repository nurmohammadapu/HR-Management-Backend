-- HR Management System Database Schema
-- PostgreSQL

-- Create Database (run this separately if needed)
-- CREATE DATABASE hr_management;

-- Connect to the database
-- \c hr_management;

-- Table: hr_users
CREATE TABLE IF NOT EXISTS hr_users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: employees
CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    age INTEGER NOT NULL CHECK (age >= 18 AND age <= 100),
    designation VARCHAR(255) NOT NULL,
    hiring_date DATE NOT NULL,
    date_of_birth DATE NOT NULL,
    salary DECIMAL(12, 2) NOT NULL CHECK (salary > 0),
    photo_path VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP NULL
);

-- Table: attendance
CREATE TABLE IF NOT EXISTS attendance (
    id SERIAL PRIMARY KEY,
    employee_id INTEGER NOT NULL,
    date DATE NOT NULL,
    check_in_time TIME NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign key constraint
    CONSTRAINT fk_employee
        FOREIGN KEY (employee_id)
        REFERENCES employees(id)
        ON DELETE CASCADE,
    
    -- Unique constraint: one attendance record per employee per day
    CONSTRAINT unique_employee_date
        UNIQUE (employee_id, date)
);

-- Create indexes for better query performance
CREATE INDEX idx_employees_name ON employees(name);
CREATE INDEX idx_employees_deleted_at ON employees(deleted_at);
CREATE INDEX idx_attendance_employee_id ON attendance(employee_id);
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_attendance_employee_date ON attendance(employee_id, date);

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers to automatically update updated_at
CREATE TRIGGER update_hr_users_updated_at
    BEFORE UPDATE ON hr_users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_employees_updated_at
    BEFORE UPDATE ON employees
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_attendance_updated_at
    BEFORE UPDATE ON attendance
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Insert sample HR users (password: password123)
-- Password hash generated with bcrypt, salt rounds: 10
INSERT INTO hr_users (email, password_hash, name) VALUES
    ('admin@hr.com', '$2b$10$YourHashedPasswordHere', 'Admin User'),
    ('hr@company.com', '$2b$10$YourHashedPasswordHere', 'HR Manager')
ON CONFLICT (email) DO NOTHING;

-- Note: You should run the seed file to insert HR users with properly hashed passwords
-- Or use the npm run seed:run command after setting up the project

-- Sample queries for testing

-- 1. Get all active employees
-- SELECT * FROM employees WHERE deleted_at IS NULL ORDER BY created_at DESC;

-- 2. Get attendance for a specific employee in a date range
-- SELECT * FROM attendance 
-- WHERE employee_id = 1 
-- AND date BETWEEN '2025-08-01' AND '2025-08-31'
-- ORDER BY date;

-- 3. Get monthly attendance report
-- SELECT 
--     e.id as employee_id,
--     e.name,
--     COUNT(DISTINCT a.date) as days_present,
--     COUNT(CASE WHEN a.check_in_time > '09:45:00' THEN 1 END) as times_late
-- FROM employees e
-- LEFT JOIN attendance a ON e.id = a.employee_id
--     AND a.date >= '2025-08-01'
--     AND a.date <= '2025-08-31'
-- WHERE e.deleted_at IS NULL
-- GROUP BY e.id, e.name
-- ORDER BY e.name;

-- 4. Get employees with their latest attendance
-- SELECT 
--     e.id,
--     e.name,
--     e.designation,
--     a.date as last_attendance_date,
--     a.check_in_time
-- FROM employees e
-- LEFT JOIN LATERAL (
--     SELECT date, check_in_time
--     FROM attendance
--     WHERE employee_id = e.id
--     ORDER BY date DESC
--     LIMIT 1
-- ) a ON true
-- WHERE e.deleted_at IS NULL;
