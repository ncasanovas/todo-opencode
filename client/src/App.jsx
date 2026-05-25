import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm.jsx";
import TodoSearch from "./components/TodoSearch.jsx";
import TodoList from "./components/TodoList.jsx";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedTodo, setSelectedTodo] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const refreshTodos = (query) => {
    const q = query ?? searchQuery;
    fetch(`/api/todos/search?q=${encodeURIComponent(q)}`)
      .then((res) => res.json())
      .then(setTodos);
  };

  useEffect(() => {
    refreshTodos(searchQuery);
  }, [searchQuery]);

  const addTodo = (title) => {
    fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    }).then(() => refreshTodos(searchQuery));
  };

  const deleteTodo = (id) => {
    fetch(`/api/todos/${id}`, { method: "DELETE" })
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
      })
      .then(() => {
        if (selectedId === id) {
          setSelectedId(null);
          setSelectedTodo(null);
        }
        refreshTodos(searchQuery);
      });
  };

  const selectTodo = (id) => {
    if (selectedId === id) {
      setSelectedId(null);
      setSelectedTodo(null);
      return;
    }
    setSelectedId(id);
    fetch(`/api/todos/${id}`)
      .then((res) => res.json())
      .then(setSelectedTodo);
  };

  const updateTodo = (id, data) => {
    fetch(`/api/todos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
      .then((res) => res.json())
      .then(() => {
        setSelectedId(null);
        setSelectedTodo(null);
        refreshTodos(searchQuery);
      });
  };

  return (
    <div className="app">
      <h1>Mis Todos</h1>
      <TodoForm onAdd={addTodo} />
      <TodoSearch value={searchQuery} onChange={setSearchQuery} />
      <TodoList
        todos={todos}
        selectedId={selectedId}
        selectedTodo={selectedTodo}
        onSelect={selectTodo}
        onDelete={deleteTodo}
        onUpdate={updateTodo}
      />
    </div>
  );
}

export default App;
