export interface User {
  id: number;
  email: string;
  name: string;
  role: 'admin' | 'employee';
}

export interface Task {
  id: number;
  title: string;
  description: string;
  status: 'Assigned' | 'Started' | 'Hold' | 'Completed';
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  assigned_to: number;
  created_by: number;
  created_at: string;
  updated_at: string;
  assigned_user_name?: string;
  assigned_user_email?: string;
  created_by_name?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  token: string | null;
}