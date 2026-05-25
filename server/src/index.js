import express from "express";
import cors from "cors";
import { createTodo, getTodos, getTodoById, searchTodos, deleteTodo, updateTodo } from "./handlers.js";
import * as todoModel from "./models/todo.model.js";

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Backend is running" });
});

app.post("/api/todos", createTodo(todoModel));
app.get("/api/todos", getTodos(todoModel));
app.get("/api/todos/search", searchTodos(todoModel));
app.get("/api/todos/:id", getTodoById(todoModel));
app.delete("/api/todos/:id", deleteTodo(todoModel));
app.put("/api/todos/:id", updateTodo(todoModel));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
