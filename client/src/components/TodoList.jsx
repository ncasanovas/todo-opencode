import { useState } from "react";

export default function TodoList({ todos, selectedId, selectedTodo, onSelect, onDelete, onUpdate }) {
  const [editTitle, setEditTitle] = useState("");
  const [editDesc, setEditDesc] = useState("");
  const [editCompleted, setEditCompleted] = useState(false);

  const openDetail = (todo) => {
    setEditTitle(todo.title);
    setEditDesc(todo.description || "");
    setEditCompleted(todo.completed);
    onSelect(todo.id);
  };

  const handleSave = () => {
    onUpdate(selectedId, {
      title: editTitle,
      description: editDesc,
      completed: editCompleted,
    });
  };

  if (todos.length === 0) {
    return <p className="empty">No hay todos todavía</p>;
  }

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={todo.id === selectedId ? "selected" : ""}
        >
          <div className="todo-item-main" onClick={() => openDetail(todo)}>
            <span className="todo-title-row">
              <span className={`todo-icon ${todo.completed ? "completed" : "pending"}`}>
                {todo.completed ? "✓" : "○"}
              </span>
              <span className="todo-title">{todo.title}</span>
            </span>
            {todo.description && (
              <span className="todo-desc-preview">{todo.description}</span>
            )}
          </div>
          <button onClick={() => onDelete(todo.id)}>Eliminar</button>
          {todo.id === selectedId && selectedTodo && (
            <div className="todo-detail">
              <label>
                <strong>Título</strong>
                <input
                  type="text"
                  className="detail-title-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
              </label>
              <label>
                <strong>Descripción</strong>
                <textarea
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                />
              </label>
              <label className="completed-label">
                <strong>Completado</strong>
                <input
                  type="checkbox"
                  checked={editCompleted}
                  onChange={(e) => setEditCompleted(e.target.checked)}
                />
                {editCompleted ? " Sí" : " No"}
              </label>
              <div className="detail-actions">
                <button className="save-detail" onClick={handleSave}>
                  Guardar
                </button>
                <button className="close-detail" onClick={() => onSelect(todo.id)}>
                  Cerrar
                </button>
              </div>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
