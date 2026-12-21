import { useState } from 'react';
import { Save } from 'lucide-react';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';

function TaskForm({ initialValues, submitLabel = 'Save Task', onSubmit }) {
  const [title, setTitle] = useState(initialValues?.title || '');
  const [description, setDescription] = useState(initialValues?.description || '');
  const [dueDate, setDueDate] = useState(initialValues?.dueDate || '');
  const [category, setCategory] = useState(initialValues?.category || TASK_CATEGORIES[0]);
  const [priority, setPriority] = useState(initialValues?.priority || 'Medium');
  const [notes, setNotes] = useState(initialValues?.notes || '');
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('Please enter a task title.');
      return;
    }

    setError('');
    const payload = {
      title: title.trim(),
      description: description.trim(),
      dueDate,
      category,
      priority,
      notes: notes.trim(),
    };

    if (onSubmit) {
      onSubmit(payload);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="task-title">Task Title</label>
        <input
          id="task-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Algorithms Assignment 3"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="task-description">Description</label>
        <textarea
          id="task-description"
          rows="3"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what needs to be done..."
        />
      </div>

      <div className="form-row-grid form-row-3">
        <div className="form-group">
          <label htmlFor="task-due-date">Due Date</label>
          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="task-category">Category</label>
          <select
            id="task-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {TASK_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            {TASK_PRIORITIES.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="task-notes">Optional Notes</label>
        <textarea
          id="task-notes"
          rows="3"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Links, textbook chapters, reminders..."
        />
      </div>

      {error && <p className="feedback-error">{error}</p>}

      <div className="form-submit-row">
        <button type="submit" className="btn-primary">
          <Save size={16} />
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default TaskForm;
