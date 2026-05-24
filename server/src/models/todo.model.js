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
