import React, { useState, useEffect } from 'react';
import { Task } from '../types';
import { apiService } from '../services/api';

export const EmployeeDashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState({ status: '', priority: '' });
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState<number | null>(null);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const tasksData = await apiService.getTasks(filters);
      setTasks(tasksData);
    } catch (error) {
      console.error('Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters]);

  const handleStatusUpdate = async (taskId: number, newStatus: Task['status']) => {
    setUpdating(taskId);
    try {
      await apiService.updateTask(taskId, { status: newStatus });
      fetchTasks();
    } catch (error) {
      console.error('Failed to update task status');
    } finally {
      setUpdating(null);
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

  const statusOptions: Task['status'][] = ['Assigned', 'Started', 'Hold', 'Completed'];

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>My Tasks</h1>
          <p>View and update your assigned tasks</p>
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
        <h3>My Tasks ({tasks.length})</h3>
        {loading ? (
          <div className="loading">Loading your tasks...</div>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks assigned to you yet.</p>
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
                  </div>
                </div>
                
                <p className="task-description">{task.description}</p>
                
                <div className="task-details">
                  <div className="detail-item">
                    <strong>Created by:</strong> {task.created_by_name}
                  </div>
                  <div className="detail-item">
                    <strong>Assigned:</strong> {new Date(task.created_at).toLocaleDateString()}
                  </div>
                  <div className="detail-item">
                    <strong>Last Updated:</strong> {new Date(task.updated_at).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="status-update-section">
                  <label><strong>Update Status:</strong></label>
                  <select
                    value={task.status}
                    onChange={(e) => handleStatusUpdate(task.id, e.target.value as Task['status'])}
                    disabled={updating === task.id}
                    className="status-select"
                  >
                    {statusOptions.map(status => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                  {updating === task.id && <span className="updating-indicator">Updating...</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};