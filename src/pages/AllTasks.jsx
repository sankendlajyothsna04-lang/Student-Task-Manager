import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Filter, Flag, PlusCircle, Search } from 'lucide-react';
import TaskList from '../components/TaskList';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';
import { getTasks } from '../services/taskStorage';

function AllTasks() {
  const [tasks, setTasks] = useState(() => getTasks());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');

  const refreshTasks = () => setTasks(getTasks());

  const query = searchQuery.trim().toLowerCase();
  const displayedTasks = tasks.filter((task) => {
    const matchesSearch =
      !query ||
      task.title.toLowerCase().includes(query) ||
      (task.description || '').toLowerCase().includes(query);
    const matchesCategory = selectedCategory === 'All' || task.category === selectedCategory;
    const matchesPriority =
      selectedPriority === 'All' || (task.priority || 'Medium') === selectedPriority;
    return matchesSearch && matchesCategory && matchesPriority;
  });

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-header-text">
          <h1>All Tasks</h1>
          <p className="page-subtitle">
            Browse, search, and filter tasks by category and priority.
          </p>
        </div>
        <Link to="/add-task" className="btn-primary">
          <PlusCircle size={16} /> Add Task
        </Link>
      </div>

      <div className="filters-bar">
        <div className="filters-top-row filters-top-row-3">
          <div className="filter-control">
            <label htmlFor="task-search">
              <Search size={13} /> Search
            </label>
            <div className="search-input-wrap">
              <span className="search-input-icon">
                <Search size={16} />
              </span>
              <input
                id="task-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title or description..."
              />
            </div>
          </div>

          <div className="filter-control">
            <label htmlFor="category-filter">
              <Filter size={13} /> Category
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {TASK_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-control">
            <label htmlFor="priority-filter">
              <Flag size={13} /> Priority
            </label>
            <select
              id="priority-filter"
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
            >
              <option value="All">All Priorities</option>
              {TASK_PRIORITIES.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="category-chips" role="group" aria-label="Category filter shortcuts">
          <button
            type="button"
            className={`category-chip ${selectedCategory === 'All' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('All')}
          >
            All
          </button>
          {TASK_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-chip ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <TaskList tasks={displayedTasks} title="Task Directory" onTasksChange={refreshTasks} />
    </div>
  );
}

export default AllTasks;
