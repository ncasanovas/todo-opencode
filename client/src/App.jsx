import { useEffect } from "react";
import useTodoStore from "./store/todoStore.js";
import TodoForm from "./components/TodoForm.jsx";
import TodoSearch from "./components/TodoSearch.jsx";
import TodoList from "./components/TodoList.jsx";
import "./App.css";

function App() {
  const todos = useTodoStore((s) => s.todos);
  const selectedId = useTodoStore((s) => s.selectedId);
  const selectedTodo = useTodoStore((s) => s.selectedTodo);
  const searchQuery = useTodoStore((s) => s.searchQuery);
  const setSearchQuery = useTodoStore((s) => s.setSearchQuery);
  const refreshTodos = useTodoStore((s) => s.refreshTodos);
  const addTodo = useTodoStore((s) => s.addTodo);
  const deleteTodo = useTodoStore((s) => s.deleteTodo);
  const selectTodo = useTodoStore((s) => s.selectTodo);
  const updateTodo = useTodoStore((s) => s.updateTodo);

  useEffect(() => {
    refreshTodos(searchQuery);
  }, [searchQuery, refreshTodos]);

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
