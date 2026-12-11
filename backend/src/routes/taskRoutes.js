import { Router } from 'express';
import tasks from '../data/tasks.js';

const router = Router();
let nextId = 1;

function validateTask(req, res, next) {
  const { title, description } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ message: 'Title is required and must be text' });
  }

  if (typeof description !== 'string' || !description.trim()) {
    return res.status(400).json({ message: 'Description is required and must be text' });
  }

  next();
}

function findTask(id) {
  return tasks.find((task) => task.id === Number(id));
}

// GET /tasks?page=1&limit=10&completed=true&sort=title
router.get('/', (req, res) => {
  let result = [...tasks];
  const { completed, sort } = req.query;

  if (completed === 'true' || completed === 'false') {
    result = result.filter((task) => task.completed === (completed === 'true'));
  }

  if (sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'newest') {
    result.sort((a, b) => b.id - a.id);
  }

  const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
  const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);
  const start = (page - 1) * limit;
  const paginatedTasks = result.slice(start, start + limit);

  res.status(200).json({
    data: paginatedTasks,
    pagination: {
      page,
      limit,
      total: result.length,
      totalPages: Math.ceil(result.length / limit)
    }
  });
});

// GET /tasks/:id
router.get('/:id', (req, res) => {
  const task = findTask(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  res.status(200).json({ data: task });
});

// POST /tasks
router.post('/', validateTask, (req, res) => {
  const task = {
    id: nextId++,
    title: req.body.title.trim(),
    description: req.body.description.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(task);
  res.status(201).json({ message: 'Task created', data: task });
});

// PUT /tasks/:id
router.put('/:id', validateTask, (req, res) => {
  const task = findTask(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  task.title = req.body.title.trim();
  task.description = req.body.description.trim();

  if (typeof req.body.completed === 'boolean') {
    task.completed = req.body.completed;
  }

  res.status(200).json({ message: 'Task updated', data: task });
});

// DELETE /tasks/:id
router.delete('/:id', (req, res) => {
  const index = tasks.findIndex((task) => task.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const [deletedTask] = tasks.splice(index, 1);
  res.status(200).json({ message: 'Task deleted', data: deletedTask });
});

export default router;
