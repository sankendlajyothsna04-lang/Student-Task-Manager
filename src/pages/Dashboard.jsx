import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Layers,
  ListTodo,
  PlusCircle,
  Sparkles,
  CheckSquare,
  TrendingUp,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';

function Dashboard() {
  const [tasks, setTasks] = useState(() => getTasks());

  const refreshTasks = () => setTasks(getTasks());

  const totalTasksCount = tasks.length;
  const completedTasksCount = tasks.filter((task) => task.status === 'completed').length;
  const pendingTasksCount = totalTasksCount - completedTasksCount;
  const completionRate =
    totalTasksCount === 0 ? 0 : Math.round((completedTasksCount / totalTasksCount) * 100);
  const highPriorityPendingCount = tasks.filter(
    (task) => task.status !== 'completed' && task.priority === 'High'
  ).length;

  const recentTasks = tasks.slice(0, 6);

  return (
    <div className="page-container">
      <section className="hero-banner">
        <div className="hero-content">
          <span className="hero-pill">
            <Sparkles size={13} /> Student Productivity Dashboard
          </span>
          <h1>Welcome back, Scholar!</h1>
          <p className="hero-subtitle">
            Track completed tasks, pending work, and your overall completion rate at a glance.
          </p>
        </div>
        <div className="hero-actions">
          <Link to="/add-task" className="btn-hero-primary">
            <PlusCircle size={17} /> Add New Task
          </Link>
          <Link to="/tasks" className="btn-hero-secondary">
            <ListTodo size={17} /> View All
          </Link>
        </div>
      </section>

      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="All tracked tasks"
          icon={Layers}
          accent="purple"
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText={`${highPriorityPendingCount} high priority`}
          icon={Clock}
          accent="blue"
        />
        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText="Finished coursework"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          label="Completion Rate"
          value={`${completionRate}%`}
          helperText={`${completedTasksCount} of ${totalTasksCount} done`}
          icon={TrendingUp}
          accent="amber"
        />
      </div>

      <section className="productivity-card" aria-label="Task completion progress">
        <div className="productivity-card-header">
          <div className="productivity-title-group">
            <h2>Overall Productivity</h2>
            <p>
              You have completed {completedTasksCount} of {totalTasksCount} tasks.{' '}
              {pendingTasksCount} remaining.
            </p>
          </div>
          <div className="productivity-percent">{completionRate}%</div>
        </div>

        <div className="progress-track" role="progressbar" aria-valuenow={completionRate} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-fill" style={{ width: `${completionRate}%` }} />
        </div>

        <div className="productivity-legend">
          <span className="legend-item">
            <span className="legend-dot dot-completed" />
            Completed: {completedTasksCount}
          </span>
          <span className="legend-item">
            <span className="legend-dot dot-pending" />
            Pending: {pendingTasksCount}
          </span>
          <span className="legend-item">
            <span className="legend-dot dot-high" />
            High Priority Pending: {highPriorityPendingCount}
          </span>
        </div>
      </section>

      <div className="quick-nav">
        <div className="quick-nav-heading">
          <h2>Quick Navigation</h2>
          <span className="quick-nav-sub">Jump straight to your most used workflows</span>
        </div>
        <div className="quick-nav-links">
          <Link to="/tasks" className="btn-basic btn-accent">
            <ListTodo size={15} /> View All Tasks
          </Link>
          <Link to="/add-task" className="btn-primary">
            <PlusCircle size={15} /> Add New Task
          </Link>
          <Link to="/completed" className="btn-basic btn-success">
            <CheckSquare size={15} /> View Completed Tasks
          </Link>
        </div>
      </div>

      <TaskList tasks={recentTasks} title="Recent Tasks" onTasksChange={refreshTasks} />
    </div>
  );
}

export default Dashboard;
