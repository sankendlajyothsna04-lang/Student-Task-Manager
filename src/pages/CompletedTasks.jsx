import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ListTodo } from 'lucide-react';
import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';

function CompletedTasks() {
  const [tasks, setTasks] = useState(() => getTasks());

  const refreshTasks = () => setTasks(getTasks());
  const completedTasks = tasks.filter((task) => task.status === 'completed');

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-text">
          <h1>Completed Tasks</h1>
          <p className="page-subtitle">Tasks currently marked as completed.</p>
        </div>
        <Link to="/tasks" className="btn-basic btn-accent">
          <ListTodo size={15} /> Browse All Tasks
        </Link>
      </div>

      <div className="completed-banner">
        <div className="completed-banner-icon">
          <CheckCircle2 size={22} />
        </div>
        <div className="completed-banner-text">
          <h3>
            {completedTasks.length} {completedTasks.length === 1 ? 'task' : 'tasks'} completed
          </h3>
          <p>Great progress! Keep checking off your coursework and project milestones.</p>
        </div>
      </div>

      <TaskList tasks={completedTasks} title="Finished Work" onTasksChange={refreshTasks} />
    </div>
  );
}

export default CompletedTasks;
