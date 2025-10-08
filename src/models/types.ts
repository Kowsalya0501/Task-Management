import { Request } from 'express';

export interface User {
  id: number;
  email: string;
  password: string;
  role: 'admin' | 'employee';
  name: string;
  created_at: Date;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'Assigned' | 'Started' | 'Hold' | 'Completed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  assigned_to: number;
  created_by: number;
  created_at: Date;
  updated_at: Date;
  assigned_user_name?: string;
  assigned_user_email?: string;
}

export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: string;
  };
}