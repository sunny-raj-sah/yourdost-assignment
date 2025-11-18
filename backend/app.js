const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());

const DATA_FILE = path.join(__dirname, "todos.json");

// Function to read data from the JSON file
function readTodos() {
  const data = fs.readFileSync(DATA_FILE, "utf8");
  return JSON.parse(data);
}

// Function to write data to the JSON file
function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// GET /todos - Retrieve all todos
app.get("/todos", (req, res) => {
  const todos = readTodos();
  res.json(todos);
});

// POST /todos - Add a new todo
app.post("/todos", (req, res) => {
  const todos = readTodos();
  const { title, completed = false } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const newTodo = { id: Date.now(), title, completed };
  todos.push(newTodo);
  writeTodos(todos);
  res.status(201).json(newTodo);
});

// PUT /todos/:id - Update a todo
app.put("/todos/:id", (req, res) => {
  const todos = readTodos();
  const id = parseInt(req.params.id);
  const index = todos.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }
  const { title, completed } = req.body;
  if (title !== undefined) todos[index].title = title;
  if (completed !== undefined) todos[index].completed = completed;
  writeTodos(todos);
  res.json(todos[index]);
});

// DELETE /todos/:id - Delete a todo
app.delete("/todos/:id", (req, res) => {
  let todos = readTodos();
  const id = parseInt(req.params.id);
  const newTodos = todos.filter((t) => t.id !== id);
  if (todos.length === newTodos.length) {
    return res.status(404).json({ error: "Todo not found" });
  }
  writeTodos(newTodos);
  res.status(204).send();
});

// Server listen
app.listen(3001, () => {
  console.log("Backend server with file system storage running on port 3001");
});
