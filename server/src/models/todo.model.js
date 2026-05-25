const todos = [];
let nextId = 1;

export const add = (title, description, completed = false) => {
  const todo = {
    id: nextId++,
    title,
    description,
    completed,
  };
  todos.push(todo);
  return todo;
};

export const getById = (id) => {
  return todos.find((t) => t.id === id) ?? null;
};

export const getAll = () => {
  return [...todos];
};

export const update = (id, { title, description, completed }) => {
  const todo = todos.find((t) => t.id === id);
  if (!todo) return null;
  if (title !== undefined) todo.title = title;
  if (description !== undefined) todo.description = description;
  if (completed !== undefined) todo.completed = completed;
  return todo;
};

export const search = (query) => {
  const q = query.toLowerCase();
  return todos.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q)
  );
};

export const remove = (id) => {
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) return null;
  const [removed] = todos.splice(index, 1);
  return removed;
};
