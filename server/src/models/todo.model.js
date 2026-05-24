const todos = [];
let nextId = 1;

export const TodoModel = {
  add(data) {
    const todo = {
      id: nextId++,
      title: data.title,
      description: data.description ?? "",
      completed: data.completed ?? false,
    };
    todos.push(todo);
    return todo;
  },

  getById(id) {
    return todos.find((t) => t.id === id) ?? null;
  },

  getAll() {
    return [...todos];
  },
};
