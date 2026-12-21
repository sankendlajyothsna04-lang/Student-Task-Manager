import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import TaskForm from '../components/TaskForm';
import { createTask } from '../services/taskStorage';

function AddTask() {
  const navigate = useNavigate();

  const handleCreate = (taskData) => {
    const created = createTask(taskData);
    navigate(created ? `/tasks/${created.id}` : '/tasks');
  };

  return (
    <div className="page-container">
      <div className="back-link-row">
        <Link to="/tasks" className="back-link">
          <ArrowLeft size={15} /> Back to All Tasks
        </Link>
      </div>

      <div className="page-header">
        <div className="page-header-text">
          <h1>Add Task</h1>
          <p className="page-subtitle">
            Create a new task with a category, due date, and priority level.
          </p>
        </div>
      </div>

      <div className="form-card">
        <TaskForm submitLabel="Create Task" onSubmit={handleCreate} />
      </div>
    </div>
  );
}

export default AddTask;
