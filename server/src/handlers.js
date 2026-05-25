export const createTodo = (todoModel) => (req, res) => {
  const { title, description, completed } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({ error: "El título es requerido" });
  }

  const newTodo = todoModel.add(
    title.trim(),
    description || "",
    completed || false,
  );

  res.status(201).json(newTodo);
};

export const getTodos = (todoModel) => (req, res) => {
  const todos = todoModel.getAll();
  res.json(todos);
};

export const getTodoById = (todoModel) => (req, res) => {
  const id = Number(req.params.id);
  const todo = todoModel.getById(id);
  if (!todo) return res.status(404).json({ error: "Todo no encontrado" });
  res.json(todo);
};

export const searchTodos = (todoModel) => (req, res) => {
  const { q } = req.query;
  if (!q || q.trim() === "") {
    return res.json(todoModel.getAll());
  }
  const results = todoModel.search(q.trim());
  res.json(results);
};

export const deleteTodo = (todoModel) => (req, res) => {
  const id = Number(req.params.id);
  const removed = todoModel.remove(id);
  if (!removed) return res.status(404).json({ error: "Todo no encontrado" });
  res.json(removed);
};

export const updateTodo = (todoModel) => (req, res) => {
  const id = Number(req.params.id);
  const { title, description, completed } = req.body;
  const updated = todoModel.update(id, { title, description, completed });
  if (!updated) return res.status(404).json({ error: "Todo no encontrado" });
  res.json(updated);
};
