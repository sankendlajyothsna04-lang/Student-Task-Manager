import { sampleTasks } from '../data/sampleTasks';

const STORAGE_KEY = 'student_task_manager_tasks';

function normalizeTask(task) {
  return {
    ...task,
    priority: task.priority || 'Medium',
    status: task.status || 'pending',
  };
}

export function getTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = sampleTasks.map(normalizeTask);
      saveTasks(seeded);
      return seeded;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(normalizeTask);
    }
  } catch {
    // Fallback to sampleTasks if localStorage is unavailable or corrupted
  }
  return sampleTasks.map(normalizeTask);
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota errors
  }
}

export function getTaskById(taskId) {
  const tasks = getTasks();
  return tasks.find((task) => task.id === taskId) || null;
}

export function createTask(taskInput) {
  const tasks = getTasks();
  const newTask = normalizeTask({
    id: `task-${Date.now()}`,
    title: taskInput.title?.trim() || 'Untitled Task',
    description: taskInput.description?.trim() || '',
    category: taskInput.category || 'Assignment',
    priority: taskInput.priority || 'Medium',
    dueDate: taskInput.dueDate || '',
    status: 'pending',
    notes: taskInput.notes?.trim() || '',
  });
  const nextTasks = [newTask, ...tasks];
  saveTasks(nextTasks);
  return newTask;
}

export function updateTask(taskId, updates) {
  const tasks = getTasks();
  let updatedTask = null;
  const nextTasks = tasks.map((task) => {
    if (task.id === taskId) {
      updatedTask = normalizeTask({ ...task, ...updates });
      return updatedTask;
    }
    return task;
  });
  saveTasks(nextTasks);
  return updatedTask;
}

export function deleteTask(taskId) {
  const tasks = getTasks();
  const nextTasks = tasks.filter((task) => task.id !== taskId);
  if (nextTasks.length === tasks.length) return false;
  saveTasks(nextTasks);
  return true;
}

export function toggleTaskStatus(taskId) {
  const tasks = getTasks();
  let updatedTask = null;
  const nextTasks = tasks.map((task) => {
    if (task.id === taskId) {
      updatedTask = {
        ...task,
        status: task.status === 'completed' ? 'pending' : 'completed',
      };
      return updatedTask;
    }
    return task;
  });
  saveTasks(nextTasks);
  return updatedTask;
}
