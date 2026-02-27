# 🚀 TaskFlow — MERN Stack Todo App

A full-stack Todo application built with **MongoDB**, **Express.js**, **Vanilla JS**, and **Node.js** featuring complete **CRUD** operations.

---

## 📁 Folder Structure

```
mern-todo/
├── backend/                    # Express.js API Server
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── middleware/
│   │   └── errorHandler.js     # Global error handler
│   ├── models/
│   │   └── Task.js             # Mongoose Task schema
│   ├── routes/
│   │   └── tasks.js            # All task CRUD routes
│   ├── .env                    # Environment variables
│   ├── server.js               # Express app entry point
│   └── package.json
│
├── frontend/                   # Vanilla JS Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── modal.js        # Task create/edit modal
│   │   │   ├── taskCard.js     # Task card component
│   │   │   └── toast.js        # Toast notifications
│   │   ├── pages/
│   │   │   └── app.js          # Main app logic
│   │   ├── services/
│   │   │   └── api.js          # Fetch API wrapper
│   │   └── styles/
│   │       └── main.css        # All styles
│   ├── index.html              # Main HTML file
│   └── package.json
│
├── package.json                # Root scripts
└── README.md
```

---

## ⚡ Quick Start

### Prerequisites
- Node.js v16+
- MongoDB (local or Atlas)
- npm

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment
Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/mern-todo
NODE_ENV=development
```

> For MongoDB Atlas, replace MONGODB_URI with your Atlas connection string.

### 3. Start Backend
```bash
cd backend
npm run dev       # Development (with nodemon)
# or
npm start         # Production
```

### 4. Open Frontend
Simply open `frontend/index.html` in your browser, OR serve it:
```bash
cd frontend
npx serve . -p 3000
```

Then visit: **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health check |
| GET | `/api/tasks` | Get all tasks (with filters) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update entire task |
| PATCH | `/api/tasks/:id/status` | Update task status only |
| DELETE | `/api/tasks/:id` | Delete a task |
| DELETE | `/api/tasks/bulk/completed` | Delete all completed tasks |
| GET | `/api/tasks/stats/summary` | Get task statistics |

### Query Parameters (GET /api/tasks)
- `status` — filter by `pending`, `in-progress`, `completed`
- `priority` — filter by `low`, `medium`, `high`
- `search` — search in title and description
- `sortBy` — `createdAt`, `dueDate`, `priority`, `title`
- `order` — `asc` or `desc`
- `page`, `limit` — pagination

---

## 🎯 Features

- ✅ **Complete CRUD** — Create, Read, Update, Delete tasks
- 📋 **Kanban Board** — 3-column layout (Pending, In Progress, Completed)
- 🔍 **Search & Filter** — Real-time search, filter by status/priority
- 📊 **Stats Dashboard** — Live task count by status
- 🏷 **Tags & Priority** — Organize tasks with tags and priority levels
- 📅 **Due Dates** — Set and track due dates with overdue indicators
- 🎨 **Responsive Design** — Works on mobile, tablet, and desktop
- 🔔 **Toast Notifications** — Real-time feedback
- ⌨️ **Keyboard Shortcuts** — `Ctrl+K` to add task, `Esc` to close modal

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML5, CSS3, Vanilla JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose ODM |
| Validation | express-validator |

---

## 📦 Task Schema

```javascript
{
  title: String,           // Required
  description: String,     // Optional
  status: String,          // pending | in-progress | completed
  priority: String,        // low | medium | high
  dueDate: Date,           // Optional
  tags: [String],          // Optional array
  createdAt: Date,         // Auto
  updatedAt: Date,         // Auto
}
```
