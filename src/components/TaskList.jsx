import { Inbox } from 'lucide-react';
import TaskCard from './TaskCard';

function TaskList({ tasks, title, onTasksChange }) {
  return (
    <section className="task-list-section">
      {title && (
        <div className="section-header">
          <h2>{title}</h2>
          <span className="section-count-pill">
            {tasks.length} {tasks.length === 1 ? 'task' : 'tasks'}
          </span>
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <Inbox size={26} />
          </div>
          <h3>No tasks found</h3>
          <p className="placeholder-text">
            There are no tasks to show right now. Add a new task or adjust your filters.
          </p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} onTasksChange={onTasksChange} />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
