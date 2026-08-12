let tasks = [];
let currentId = 1;

const findTaskIndex = (id) => tasks.findIndex((task) => task.id === id);

export const getTasks = (req, res) => res.status(200).json(tasks);

export const getTask = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const task = tasks.find((item) => item.id === id);
  if (!task) return res.status(404).json({ error: 'Task not found' });
  res.status(200).json(task);
};

export const createTask = (req, res) => {
  const { text } = req.body;

  if (typeof text !== 'string' || text.trim() === '') {
    return res.status(400).json({ error: 'Task text is required' });
  }
  if (text.trim().length > 255) {
    return res.status(400).json({ error: 'Task text must be 255 characters or fewer' });
  }

  const newTask = {
    id: currentId++,
    text: text.trim(),
    completed: false,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
};

export const updateTask = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const taskIndex = findTaskIndex(id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { text, completed } = req.body;

  if (text !== undefined && (typeof text !== 'string' || text.trim() === '')) {
    return res.status(400).json({ error: 'Task text must be a non-empty string' });
  }
  if (text !== undefined && text.trim().length > 255) {
    return res.status(400).json({ error: 'Task text must be 255 characters or fewer' });
  }
  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'completed must be a boolean' });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    ...(text !== undefined ? { text: text.trim() } : {}),
    ...(completed !== undefined ? { completed } : {})
  };

  res.status(200).json(tasks[taskIndex]);
};

export const deleteTask = (req, res) => {
  const id = Number.parseInt(req.params.id, 10);
  const taskIndex = findTaskIndex(id);

  if (taskIndex === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(taskIndex, 1);
  res.status(204).end();
};
