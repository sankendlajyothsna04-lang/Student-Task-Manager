import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Edit,
  Flag,
  Tag,
  Trash2,
} from 'lucide-react';
import TaskForm from '../components/TaskForm';
import {
  deleteTask,
  getTaskById,
  toggleTaskStatus,
  updateTask,
} from '../services/taskStorage';

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(() => getTaskById(id));
  const [isEditing, setIsEditing] = useState(false);

  if (!task) {
    return (
      <div className="page-container">
        <div className="not-found-card">
          <div className="empty-state-icon">
            <AlertCircle size={26} />
          </div>
          <h1>Task Not Found</h1>
          <p className="placeholder-text">No task found with ID: {id}</p>
          <Link to="/tasks" className="btn-primary">
            <ArrowLeft size={16} /> Return to All Tasks
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = task.status === 'completed';
  const priority = task.priority || 'Medium';

  const handleToggleStatus = () => {
    const updated = toggleTaskStatus(task.id);
    if (updated) setTask(updated);
  };

  const handleUpdate = (updates) => {
    const updated = updateTask(task.id, updates);
    if (updated) {
      setTask(updated);
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    deleteTask(task.id);
    navigate('/tasks');
  };

  return (
    <div className="page-container">
      <div className="back-link-row">
        <Link to="/tasks" className="back-link">
          <ArrowLeft size={15} /> Back to All Tasks
        </Link>
      </div>

      <div className="details-box">
        <div className="details-header">
          <h1>{task.title}</h1>
          <span className={`status-badge ${isCompleted ? 'status-completed' : 'status-pending'}`}>
            {isCompleted ? <CheckCircle2 size={14} /> : <Clock size={14} />}
            {task.status}
          </span>
        </div>

        <div className="details-meta-grid">
          <div className="details-meta-item">
            <span className="details-meta-label">
              {isCompleted ? <CheckCircle2 size={13} /> : <Clock size={13} />} Status
            </span>
            <span className="details-meta-value">{task.status}</span>
          </div>

          <div className="details-meta-item">
            <span className="details-meta-label">
              <Flag size={13} /> Priority
            </span>
            <span className="details-meta-value">{priority}</span>
          </div>

          <div className="details-meta-item">
            <span className="details-meta-label">
              <Tag size={13} /> Category
            </span>
            <span className="details-meta-value">{task.category}</span>
          </div>

          <div className="details-meta-item">
            <span className="details-meta-label">
              <Calendar size={13} /> Due Date
            </span>
            <span className="details-meta-value">{task.dueDate || 'Not set'}</span>
          </div>
        </div>

        <div className="details-content-block">
          <h3>Description</h3>
          <p>{task.description || 'No description provided.'}</p>
        </div>

        <div className="details-content-block">
          <h3>Notes</h3>
          <p>{task.notes || 'No notes provided.'}</p>
        </div>

        <div className="details-actions">
          <button
            type="button"
            onClick={handleToggleStatus}
            className={`btn-basic ${isCompleted ? '' : 'btn-success'}`}
          >
            {isCompleted ? <Clock size={15} /> : <CheckCircle2 size={15} />}
            {isCompleted ? 'Mark as Pending' : 'Mark as Completed'}
          </button>
          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="btn-basic btn-accent"
          >
            <Edit size={15} /> {isEditing ? 'Cancel Edit' : 'Edit Task'}
          </button>
          <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
            <Trash2 size={15} /> Delete Task
          </button>
        </div>
      </div>

      {isEditing && (
        <div className="edit-section">
          <h2>Edit Task</h2>
          <TaskForm initialValues={task} submitLabel="Update Task" onSubmit={handleUpdate} />
        </div>
      )}
    </div>
  );
}

export default TaskDetails;
