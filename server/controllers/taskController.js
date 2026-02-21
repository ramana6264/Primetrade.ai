const Task = require('../models/Task');

async function listTasks(req, res) {
  const { search = '', status } = req.query;

  const query = {
    user: req.user._id,
    title: { $regex: search, $options: 'i' },
  };

  if (status && ['todo', 'in_progress', 'done'].includes(status)) {
    query.status = status;
  }

  const tasks = await Task.find(query).sort({ createdAt: -1 });
  return res.status(200).json(tasks);
}

async function createTask(req, res) {
  const { title, description, status, dueDate } = req.body;

  const task = await Task.create({
    user: req.user._id,
    title,
    description,
    status,
    dueDate: dueDate || null,
  });

  return res.status(201).json(task);
}

async function updateTask(req, res) {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  const { title, description, status, dueDate } = req.body;

  task.title = title ?? task.title;
  task.description = description ?? task.description;
  task.status = status ?? task.status;
  task.dueDate = dueDate ?? task.dueDate;

  const updated = await task.save();
  return res.status(200).json(updated);
}

async function deleteTask(req, res) {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  return res.status(200).json({ message: 'Task deleted' });
}

module.exports = {
  listTasks,
  createTask,
  updateTask,
  deleteTask,
};
