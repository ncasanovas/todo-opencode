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
