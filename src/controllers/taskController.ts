import { Response } from 'express';
import { AuthRequest } from '../models/types';
import { pool } from '../models/database';

export const createTask = async (req: AuthRequest, res: Response) => {
  const { title, description, priority, assigned_to } = req.body;

  try {
    if (!title || !description || !priority || !assigned_to) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const result = await pool.query(
      `INSERT INTO tasks (title, description, status, priority, assigned_to, created_by) 
       VALUES ($1, $2, 'Assigned', $3, $4, $5) 
       RETURNING *`,
      [title, description, priority, assigned_to, req.user?.id]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ message: 'Server error while creating task' });
  }
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const { status, priority } = req.query;
  const userId = req.user?.id;
  const userRole = req.user?.role;

  try {
    let query = `
      SELECT t.*, u.name as assigned_user_name, u.email as assigned_user_email,
             creator.name as created_by_name
      FROM tasks t
      LEFT JOIN users u ON t.assigned_to = u.id
      LEFT JOIN users creator ON t.created_by = creator.id
    `;
    const params: any[] = [];
    let conditions: string[] = [];

    if (userRole === 'employee') {
      conditions.push(`t.assigned_to = $${params.length + 1}`);
      params.push(userId);
    }

    if (status) {
      conditions.push(`t.status = $${params.length + 1}`);
      params.push(status);
    }

    if (priority) {
      conditions.push(`t.priority = $${params.length + 1}`);
      params.push(priority);
    }

    if (conditions.length > 0) {
      query += ` WHERE ${conditions.join(' AND ')}`;
    }

    query += ' ORDER BY t.created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ message: 'Server error while fetching tasks' });
  }
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { title, description, status, priority, assigned_to } = req.body;
  const userId = req.user?.id;
  const userRole = req.user?.role;

  try {
    // Check if task exists
    const taskResult = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
    if (taskResult.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const task = taskResult.rows[0];

    // Check permissions
    if (userRole === 'employee' && task.assigned_to !== userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    // Employees can only update status
    if (userRole === 'employee') {
      if (!status) {
        return res.status(400).json({ message: 'Status is required' });
      }
      const result = await pool.query(
        'UPDATE tasks SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *',
        [status, id]
      );
      return res.json(result.rows[0]);
    }

    // Admins can update all fields
    const result = await pool.query(
      `UPDATE tasks 
       SET title = COALESCE($1, title), 
           description = COALESCE($2, description), 
           status = COALESCE($3, status), 
           priority = COALESCE($4, priority), 
           assigned_to = COALESCE($5, assigned_to), 
           updated_at = CURRENT_TIMESTAMP 
       WHERE id = $6 RETURNING *`,
      [title, description, status, priority, assigned_to, id]
    );

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ message: 'Server error while updating task' });
  }
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING *', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ message: 'Server error while deleting task' });
  }
};

export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const result = await pool.query(
      'SELECT id, name, email, role FROM users WHERE role = $1 ORDER BY name',
      ['employee']
    );
    res.json(result.rows);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Server error while fetching users' });
  }
};