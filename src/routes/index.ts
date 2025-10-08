import express from 'express';
import { register, login } from '../controllers/authController';
import { createTask, getTasks, updateTask, deleteTask, getUsers } from '../controllers/taskController';
import { authenticateToken, requireAdmin } from '../middleware/auth';

const router = express.Router();

// Auth routes
router.post('/auth/register', register);
router.post('/auth/login', login);

// Task routes
router.get('/tasks', authenticateToken, getTasks);
router.post('/tasks', authenticateToken, requireAdmin, createTask);
router.put('/tasks/:id', authenticateToken, updateTask);
router.delete('/tasks/:id', authenticateToken, requireAdmin, deleteTask);

// User routes
router.get('/users', authenticateToken, requireAdmin, getUsers);

export default router;