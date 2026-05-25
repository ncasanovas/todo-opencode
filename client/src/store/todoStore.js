import { create } from "zustand";

const useTodoStore = create((set, get) => ({
  todos: [],
  selectedId: null,
  selectedTodo: null,
  searchQuery: "",

  setSearchQuery: (query) => set({ searchQuery: query }),

  refreshTodos: (query) => {
    const q = query ?? get().searchQuery;
    fetch(`/api/todos/search?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then((todos) => set({ todos }));
  },

  addTodo: (title) => {
    fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }).then(() => get().refreshTodos());
  },

  deleteTodo: (id) => {
    fetch(`/api/todos/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
      })
      .then(() => {
        if (get().selectedId === id) {
          set({ selectedId: null, selectedTodo: null });
        }
        get().refreshTodos();
      });
  },

  selectTodo: (id) => {
    if (get().selectedId === id) {
      set({ selectedId: null, selectedTodo: null });
      return;
    }
    set({ selectedId: id });
    fetch(`/api/todos/${id}`)
      .then((res) => res.json())
      .then((selectedTodo) => set({ selectedTodo }));
  },

  updateTodo: (id, data) => {
    fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => {
        set({ selectedId: null, selectedTodo: null });
        get().refreshTodos();
      });
  },
}));

export default useTodoStore;
