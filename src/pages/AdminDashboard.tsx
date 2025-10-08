import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { apiService } from '../services/api';
import { TaskForm } from '../components/TaskForm';

export const AdminDashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    assigned: 0,
    completed: 0,
    inProgress: 0
  });

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const tasksData = await apiService.getTasks(filters);
      setTasks(tasksData);
      updateStats(tasksData);
    } catch (error) {
      console.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const updateStats = (tasksData: Task[]) => {
    const total = tasksData.length;
    const assigned = tasksData.filter(t => t.status === 'Assigned').length;
    const completed = tasksData.filter(t => t.status === 'Completed').length;
    const inProgress = tasksData.filter(t => t.status === 'Started' || t.status === 'Hold').length;
    
    setStats({ total, assigned, completed, inProgress });
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await apiService.deleteTask(id);
        fetchTasks();
      } catch (error) {
        console.error('Failed to delete task');
      }
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Low': return '#10b981';
      case 'Medium': return '#f59e0b';
      case 'High': return '#ef4444';
      case 'Urgent': return '#dc2626';
      default: return '#6b7280';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Assigned': return '#3b82f6';
      case 'Started': return '#8b5cf6';
      case 'Hold': return '#f59e0b';
      case 'Completed': return '#10b981';
      default: return '#6b7280';
    }
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Admin Dashboard</h1>
          <p>Manage tasks and assignments</p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          + Create Task
        </button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon total"></div>
          <div className="stat-info">
            <h3>{stats.total}</h3>
            <p>Total Tasks</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon assigned"></div>
          <div className="stat-info">
            <h3>{stats.assigned}</h3>
            <p>Assigned</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon progress"></div>
          <div className="stat-info">
            <h3>{stats.inProgress}</h3>
            <p>In Progress</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed"></div>
          <div className="stat-info">
            <h3>{stats.completed}</h3>
            <p>Completed</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <h3>Filter Tasks</h3>
        <div className="filters">
          <select
            value={filters.status}
            onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
          >
            <option value="">All Statuses</option>
            <option value="Assigned">Assigned</option>
            <option value="Started">Started</option>
            <option value="Hold">Hold</option>
            <option value="Completed">Completed</option>
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters(prev => ({ ...prev, priority: e.target.value }))}
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
          <button 
            onClick={() => setFilters({ status: '', priority: '' })}
            className="btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Tasks List */}
      <div className="tasks-section">
        <h3>Tasks ({tasks.length})</h3>
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found. Create your first task!</p>
          </div>
        ) : (
          <div className="tasks-grid">
            {tasks.map(task => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <h4>{task.title}</h4>
                  <div className="task-meta">
                    <span 
                      className="priority-badge"
                      style={{ backgroundColor: getPriorityColor(task.priority) }}
                    >
                      {task.priority}
                    </span>
                    <span 
                      className="status-badge"
                      style={{ backgroundColor: getStatusColor(task.status) }}
                    >
                      {task.status}
                    </span>
                  </div>
                </div>
                
                <p className="task-description">{task.description}</p>
                
                <div className="task-details">
                  <div className="detail-item">
                    <strong>Assigned to:</strong> {task.assigned_user_name}
                  </div>
                  <div className="detail-item">
                    <strong>Created by:</strong> {task.created_by_name}
                  </div>
                  <div className="detail-item">
                    <strong>Created:</strong> {new Date(task.created_at).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="task-actions">
                  <button 
                    onClick={() => { setEditingTask(task); setShowForm(true); }}
                    className="btn-secondary"
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(task.id)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Task Form Modal */}
      {(showForm || editingTask) && (
        <TaskForm
          task={editingTask}
          onSave={() => {
            setShowForm(false);
            setEditingTask(undefined);
            fetchTasks();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(undefined);
          }}
        />
      )}
    </div>
  );
};