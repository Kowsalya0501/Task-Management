# Task Management App
Task-Management Web For Admin &amp; Employee

A full-stack task management application with role-based access control built with React, TypeScript, Node.js, and PostgreSQL.

## Features

- **Authentication**: JWT-based login system
- **Role-based Access**: Admin and Employee roles
- **Task Management**: 
  - Admin: Create, assign, update, delete tasks
  - Employee: View assigned tasks, update status
- **Task Status**: Assigned, Started, Hold, Completed
- **Priority Levels**: Low, Medium, High, Urgent
- **Responsive Design**: Mobile-friendly UI
- **Real-time Updates**: Instant status updates

## Tech Stack

### Backend
- Node.js with TypeScript
- Express.js
- PostgreSQL with pg
- JWT Authentication
- bcryptjs for password hashing
- CORS enabled

### Frontend
- React.js with TypeScript
- Context API for state management
- Modern CSS with CSS Grid & Flexbox
- Responsive design

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

## Backend Setup Steps
Navigate to backend directory: cd backend

Install dependencies: npm install

Create database: sudo -u postgres psql -c "CREATE DATABASE task_management;"

Configure environment file (.env) with database details
PORT=5000
JWT_SECRET=task-management-secret-key-2024
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_management
DB_USER=postgres
DB_PASSWORD=password

Start server: npm run dev

## Frontend Setup Steps
Navigate to frontend directory: cd frontend

Install dependencies: npm install

Start application: npm start

 ## Test Login Credentials
Admin Account (Full Access)
Email: admin@taskapp.com

Password: admin123

Permissions: Create, edit, delete tasks, assign to employees

Employee Account (Limited Access)
Email: employee@taskapp.com

Password: employee123

Permissions: View assigned tasks, update status only

## For Administrators
Login with admin credentials

Create new tasks using "Create Task" button

Assign tasks to employees from dropdown

View all tasks in dashboard with statistics

Filter tasks by status and priority

Edit or delete existing tasks as needed

## For Employees
Login with employee credentials

View only tasks assigned to you

Update task status using dropdown menu

Filter personal tasks for better organization

Track progress through different status stages


