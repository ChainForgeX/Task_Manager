<div align="center">

# 📝 Task Manager

**A full-stack MERN application for creating, updating, and managing daily tasks efficiently**

![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat&logo=mongoose&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

</div>

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [API Endpoints](#-api-endpoints)
- [Getting Started](#-getting-started)
- [Learning Outcomes](#-learning-outcomes)
- [Future Improvements](#-future-improvements)
- [Author](#-author)

---

## 📖 Overview

**Task Manager** is a full-stack MERN application that enables users to create, update, delete, and manage daily tasks efficiently. The project demonstrates CRUD operations, REST API development, and MongoDB integration.

The application provides a simple and organized way to track tasks and improve productivity — with a React frontend consuming a clean Express REST API backed by MongoDB.

---

## ✨ Features

| Feature | Description |
|---|---|
| ➕ Create Tasks | Add new tasks with title and details |
| 📋 View Tasks | Fetch and display all tasks from the database |
| ✏️ Update Tasks | Edit existing task details |
| 🗑️ Delete Tasks | Remove tasks permanently |
| 🗄️ MongoDB Data Persistence | All tasks stored and retrieved from MongoDB |
| 🔗 REST API Integration | Frontend communicates through a clean Express API |

---

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React, JavaScript, CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB, Mongoose |

---

## 🏗 Architecture

```mermaid
flowchart TD
    A[👤 User] --> B[⚛️ React Frontend]
    B --> C[🔗 REST API Calls]
    C --> D[🚀 Express.js Server]
    D --> E[📦 Mongoose ODM]
    E --> F[🗄️ MongoDB Database]
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/tasks` | Fetch all tasks |
| `POST` | `/api/tasks` | Create a new task |
| `PUT` | `/api/tasks/:id` | Update a task by ID |
| `DELETE` | `/api/tasks/:id` | Delete a task by ID |

```js
// GET all tasks
router.get('/api/tasks', async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// POST create task
router.post('/api/tasks', async (req, res) => {
  const task = new Task(req.body);
  await task.save();
  res.status(201).json(task);
});

// PUT update task
router.put('/api/tasks/:id', async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(task);
});

// DELETE task
router.delete('/api/tasks/:id', async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: 'Task deleted' });
});
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)

### Installation

```bash
# Clone the repository
git clone https://github.com/Jeevan9898/task-manager.git
cd task-manager

# Install backend dependencies
npm install

# Set up environment variables
cp .env.example .env
# Add your MONGO_URI and PORT to .env

# Start the backend server
npm run dev

# In a new terminal, install and start the frontend
cd client
npm install
npm start
```

---

## 🎓 Learning Outcomes

- CRUD Operations
- REST API Development
- MongoDB Integration
- React State Management
- Backend Architecture

---

## 🔮 Future Improvements

- [ ] Authentication
- [ ] Task Categories
- [ ] Due Dates
- [ ] Notifications

---

## 👤 Author

**Jeevan Yadav**

[![Portfolio](https://img.shields.io/badge/Portfolio-000?style=flat&logo=vercel&logoColor=white)](https://jeevan-yadav.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Jeevan9898-181717?style=flat&logo=github)](https://github.com/Jeevan9898)
