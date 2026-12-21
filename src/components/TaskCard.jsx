import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, CheckCircle2, Clock, Flag, Tag, Trash2 } from 'lucide-react';
import { deleteTask, toggleTaskStatus } from '../services/taskStorage';

function getCategoryClass(category) {
  switch ((category || '').toLowerCase()) {
    case 'assignment':
      return 'cat-assignment';
    case 'examination':
      return 'cat-examination';
    case 'project':
      return 'cat-project';
    case 'personal':
      return 'cat-personal';
    case 'learning':
      return 'cat-learning';
    default:
      return 'cat-default';
  }
}

function getPriorityClass(priority) {
  switch ((priority || 'Medium').toLowerCase()) {
    case 'high':
      return 'priority-high';
    case 'low':
      return 'priority-low';
    default:
      return 'priority-medium';
  }
}

function TaskCard({ task, onTasksChange }) {
  const isCompleted = task.status === 'completed';
  const priority = task.priority || 'Medium';

  const handleToggleStatus = () => {
    toggleTaskStatus(task.id);
    if (onTasksChange) onTasksChange();
  };

  const handleDelete = () => {
    deleteTask(task.id);
    if (onTasksChange) onTasksChange();
  };

  return (
    <article className={`task-card ${isCompleted ? 'is-completed' : ''}`}>
      <div className="task-card-header">
        <h3 className="task-title">
          <Link to={`/tasks/${task.id}`}>{task.title}</Link>
        </h3>
        <span className={`status-badge ${isCompleted ? 'status-completed' : 'status-pending'}`}>
          {isCompleted ? <CheckCircle2 size={13} /> : <Clock size={13} />}
          {task.status}
        </span>
      </div>

      <p className="task-description">{task.description}</p>

      <div className="task-meta">
        <span className={`priority-badge ${getPriorityClass(priority)}`}>
          <Flag size={11} /> {priority}
        </span>
        <span className={`category-badge ${getCategoryClass(task.category)}`}>
          <Tag size={12} /> {task.category}
        </span>
        {task.dueDate && (
          <span className="due-date-pill">
            <Calendar size={12} /> Due: {task.dueDate}
          </span>
        )}
      </div>

      <div className="task-actions">
        <Link to={`/tasks/${task.id}`} className="btn-link">
          View Details <ArrowUpRight size={14} />
        </Link>
        <button
          type="button"
          onClick={handleToggleStatus}
          className={`btn-basic ${isCompleted ? '' : 'btn-success'}`}
        >
          {isCompleted ? 'Mark Pending' : 'Mark Completed'}
        </button>
        <button type="button" onClick={handleDelete} className="btn-basic btn-danger">
          <Trash2 size={14} /> Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
