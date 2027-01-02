# FocusBoard API

A RESTful backend API for a personal task and study planner built with **Node.js**, **TypeScript**, and **Express**, featuring JSON file persistence, Zod validation, query filtering/sorting, productivity statistics, request logging, and centralized error handling.

---

## 1. Overview & Features

FocusBoard API allows users to:
- Create, read, update, and delete daily study and personal tasks.
- Validate request payloads using **Zod** schemas (`createTaskSchema` and `updateTaskSchema`).
- Organize tasks by **status** (`pending`, `in-progress`, `completed`) and **priority** (`low`, `medium`, `high`).
- Search task titles, combine query filters, and sort results by creation date (`createdAt`).
- Retrieve real-time task productivity statistics.
- Persist tasks safely to a local JSON file (`src/data/tasks/tasksData.json`).

---

## 2. Technology Stack

- **Node.js:** JavaScript runtime environment
- **TypeScript:** Static typing, interfaces, and type safety
- **Express.js:** HTTP server, modular routing, and middleware
- **Zod:** Runtime schema validation for request bodies
- **uuid:** Unique UUIDv4 generation for task IDs
- **Node.js Built-in Modules:** `node:fs/promises` and `node:path` for file persistence
- **CORS & dotenv:** Cross-origin support and environment configuration

---

## 3. Getting Started (How to Run)

### Prerequisites
- **Node.js** (v18 or higher recommended)
- **npm**

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd focusboard-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Copy `.env.example` to `.env` and set your port:
   ```bash
   cp .env.example .env
   ```
   Example `.env`:
   ```env
   PORT=3000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   *(For production build and execution)*:
   ```bash
   npm run build
   npm start
   ```

The API runs on `http://localhost:3000`.

---

## 4. Data Persistence

Tasks are saved locally in `src/data/tasks/tasksData.json` via `src/utils/task-storage.ts`:
- **First Run (`ENOENT`):** If `tasksData.json` does not exist yet, `loadTasks()` creates the directory and initializes the file with `[]`.
- **Error Propagation:** Other file system errors (such as `EACCES` permission errors) or corrupted JSON syntax errors are re-thrown to the centralized error handler rather than overwriting existing data.

---

## 5. Data Model

```typescript
export type Task = {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
};
```

---

## 6. API Endpoints

### A. Task Management (`/api/tasks`)

#### 1. Create a Task
- **Endpoint:** `POST /api/tasks`
- **Request Body:** (`status` defaults to `"pending"` and `priority` defaults to `"medium"` if omitted)
  ```json
  {
    "title": "Master Express CRUD",
    "description": "Test all 5 routes",
    "status": "pending",
    "priority": "high",
    "dueDate": "2026-12-31"
  }
  ```
- **Success Response (`201 Created`):**
  ```json
  {
    "message": "Task created successfully",
    "task": {
      "id": "8c6acc42-97f3-4db6-ba49-3074ccd051a5",
      "title": "Master Express CRUD",
      "description": "Test all 5 routes",
      "status": "pending",
      "priority": "high",
      "dueDate": "2026-12-31",
      "createdAt": "2026-12-29T23:36:04.977Z",
      "updatedAt": "2026-12-29T23:36:04.977Z"
    }
  }
  ```
- **Validation Error (`400 Bad Request`):**
  ```json
  {
    "message": "Validation failed",
    "errors": {
      "title": ["Title is required"]
    }
  }
  ```

---

#### 2. Retrieve All Tasks (with Filtering, Searching & Sorting)
- **Endpoint:** `GET /api/tasks`
- **Optional Query Parameters:**
  - `status`: Filter by `pending`, `in-progress`, or `completed` (e.g., `?status=pending`)
  - `priority`: Filter by `low`, `medium`, or `high` (e.g., `?priority=high`)
  - `search`: Case-insensitive substring search on task titles (e.g., `?search=node`)
  - `sortBy`: Field to sort by; currently supports `createdAt` (e.g., `?sortBy=createdAt`)
  - `order`: Sort direction, `asc` or `desc` (e.g., `?order=desc`)
- **Combined Example:** `GET /api/tasks?status=pending&priority=high&sortBy=createdAt&order=desc`
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Tasks retrieved successfully",
    "tasks": [
      {
        "id": "8c6acc42-97f3-4db6-ba49-3074ccd051a5",
        "title": "Master Express CRUD",
        "description": "Test all 5 routes",
        "status": "pending",
        "priority": "high",
        "dueDate": "2026-12-31",
        "createdAt": "2026-12-29T23:36:04.977Z",
        "updatedAt": "2026-12-29T23:36:04.977Z"
      }
    ]
  }
  ```
- **Invalid Query Error (`400 Bad Request`):**
  ```json
  {
    "message": "Invalid status. Allowed: pending, in-progress, completed"
  }
  ```

---

#### 3. Retrieve a Single Task
- **Endpoint:** `GET /api/tasks/:id`
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Task retrieved successfully",
    "task": {
      "id": "8c6acc42-97f3-4db6-ba49-3074ccd051a5",
      "title": "Master Express CRUD",
      "description": "Test all 5 routes",
      "status": "pending",
      "priority": "high",
      "dueDate": "2026-12-31",
      "createdAt": "2026-12-29T23:36:04.977Z",
      "updatedAt": "2026-12-29T23:36:04.977Z"
    }
  }
  ```
- **Not Found Response (`404 Not Found`):**
  ```json
  {
    "message": "Task not found"
  }
  ```

---

#### 4. Update a Task
- **Endpoint:** `PATCH /api/tasks/:id`
- **Notes:** `id` and `createdAt` are protected and cannot be modified; `updatedAt` is updated automatically.
- **Request Body (Partial Update):**
  ```json
  {
    "status": "completed",
    "priority": "medium"
  }
  ```
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Task updated successfully",
    "task": {
      "id": "8c6acc42-97f3-4db6-ba49-3074ccd051a5",
      "title": "Master Express CRUD",
      "description": "Test all 5 routes",
      "status": "completed",
      "priority": "medium",
      "dueDate": "2026-12-31",
      "createdAt": "2026-12-29T23:36:04.977Z",
      "updatedAt": "2026-12-31T04:00:00.000Z"
    }
  }
  ```
- **Validation Error (`400 Bad Request`):**
  ```json
  {
    "message": "Validation failed",
    "errors": {
      "status": ["Invalid enum value..."]
    }
  }
  ```
- **Not Found Response (`404 Not Found`):**
  ```json
  {
    "message": "Task not found"
  }
  ```

---

#### 5. Delete a Task
- **Endpoint:** `DELETE /api/tasks/:id`
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Task deleted successfully"
  }
  ```
- **Not Found Response (`404 Not Found`):**
  ```json
  {
    "message": "Task not found"
  }
  ```

---

### B. Task Statistics (`/api/tasks/stats`)

#### Get Productivity Summary
- **Endpoint:** `GET /api/tasks/stats`
- **Success Response (`200 OK`):**
  ```json
  {
    "message": "Stats retrived successfully",
    "Stats": {
      "total": 20,
      "pending": 8,
      "inProgress": 5,
      "completed": 7,
      "highPriority": 4
    }
  }
  ```

---

## 7. Middleware & Error Responses

### Request Logger (`src/middleware/request-logger-middleware.ts`)
Logs every incoming request with ISO timestamp, HTTP method, URL, status code, and duration:
```text
[2026-12-31T03:43:00.000Z] GET /api/tasks 200 - 12ms
```

### Standardized Middleware Error Responses
- **404 Not Found (`src/middleware/not-found-middleware.ts`):**
  ```json
  {
    "success": false,
    "message": "Route /api/unknown not found"
  }
  ```
- **500 Internal Server Error (`src/middleware/error-handler-middleware.ts`):**
  ```json
  {
    "success": false,
    "message": "Internal Server Error"
  }
  ```

---

## 8. Project Structure

```text
src/
├── data/
│   └── tasks/
│       └── tasksData.json               # JSON file storage
├── middleware/
│   ├── error-handler-middleware.ts      # Centralized error handler
│   ├── not-found-middleware.ts          # 404 route fallback
│   └── request-logger-middleware.ts     # Request logging middleware
├── modules/
│   ├── controller/
│   │   └── tasks/
│   │       ├── taskFiltering.controller.ts
│   │       ├── taskManagement.controller.ts
│   │       └── taskStatistics.controller.ts
│   ├── router/
│   │   ├── pets/
│   │   │   └── task.router.ts
│   │   └── tasks/
│   │       ├── taskManagement.router.ts
│   │       └── taskStatistic.router.ts
│   ├── service/
│   │   └── tasks/
│   │       └── task.service.ts
│   ├── types/
│   │   └── task.types.ts
│   └── validation/
│       └── task.validation.ts
├── utils/
