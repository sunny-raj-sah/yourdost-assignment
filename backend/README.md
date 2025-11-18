Simple To-Do CRUD API (Node.js + Express with JSON Storage)

**-Overview**
This project provides a RESTful API to manage to-do items with full CRUD functionality. Data is stored persistently in a local JSON file (todos.json) using Node.js file system module (fs). This eliminates the need for a database.

**Features**
GET /todos — Retrieve all to-dos

POST /todos — Create a new to-do

PUT /todos/:id — Update a to-do by id

DELETE /todos/:id — Delete a to-do by id

Uses todos.json for data storage

Input validation (title is required)

Each to-do has an id, title, and completed boolean field

**Setup Instructions**

Ensure you have Node.js installed.

Clone or download the project files.

In the backend directory, create a file named todos.json with this initial content:

**json**
[]

**Install dependencies:**

npm install express

**Running the Server**

node app.js
The server listens on port 3001 by default. You can now access the API endpoints.

**API Usage Examples**

# Get all to-dos:

GET http://localhost:3001/todos

# Create a to-do:

POST http://localhost:3001/todos
Content-Type: application/json

{
"title": "Buy groceries",
"completed": false
}

# Update a to-do:

PUT http://localhost:3001/todos/123456789
Content-Type: application/json

{
"title": "Buy groceries and cook dinner",
"completed": true
}

# Delete a to-do:

DELETE http://localhost:3001/todos/123456789

**File Structure**

/backend
├── app.js # Main Express application
├── todos.json # JSON file storing to-do items
├── package.json # NPM dependencies
├── README.md

**Notes**
Data is persisted between server restarts through todos.json

To reset all data, clear the content of todos.json to an empty array []

ids are generated using timestamps, ensuring uniqueness
