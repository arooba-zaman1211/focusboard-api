# FocusBoard API

**Phase 1 – Practical Backend Engineering Project**

A REST API for managing personal tasks, learning goals, priorities, and study progress.

---

## 1. Project Overview

FocusBoard is a backend application for a personal task and study planner.

Imagine a user who wants to:
- Create and manage daily tasks.
- Organize tasks according to priority.
- Track task completion status.
- Search and filter tasks.
- Monitor productivity through statistics.

Your responsibility is to build the backend API that handles these operations. A frontend application could consume this API in the future.

**Project Scope:** Backend development only. No frontend is required.

## 2. Technology Stack

| Technology | Purpose |
|:---|:---|
| Node.js | JavaScript runtime |
| TypeScript | Application language and type safety |
| Express.js | HTTP server, routing and middleware |
| Node.js Built-in Modules | File system, events, paths and UUID generation |
| npm | Package management |
| Git & GitHub | Version control |
| Postman / Thunder Client | API testing |

### Data Storage

- Start with an in-memory array for storing tasks.
- Later, optionally implement JSON file persistence using `node:fs/promises`.

**Not included in Phase 1:**
- PostgreSQL
- MongoDB
- Prisma
- TypeORM
- NestJS

The objective is to understand Node.js, TypeScript and Express before introducing database integration or another framework.

---

## 3. Functional Requirements

### Feature 1: Task Management (CRUD)

Each task must follow this structure:

```typescript
interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
  priority: "low" | "medium" | "high";
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}
```

**Required API Endpoints**

| Method | Endpoint | Description |
|:---:|:---|:---|
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a single task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

**Implementation Requirements**

- [ ] Generate unique IDs for every task.
- [ ] Generate `createdAt` and `updatedAt` automatically.
- [ ] Validate status and priority values.
- [ ] Return appropriate HTTP status codes.
- [ ] Handle nonexistent task IDs.
- [ ] Prevent users from modifying `id` and `createdAt`.
- [ ] Update `updatedAt` whenever a task is modified.

### Feature 2: Filtering, Searching and Sorting

Users should be able to retrieve tasks using different conditions.

| Endpoint | Expected Behaviour |
|:---|:---|
| `GET /api/tasks?status=pending` | Filter by status |
| `GET /api/tasks?priority=high` | Filter by priority |
| `GET /api/tasks?search=node` | Search task titles |
| `GET /api/tasks?status=pending&priority=high` | Combine filters |
| `GET /api/tasks?sortBy=createdAt&order=desc` | Sort by creation date |

**Implementation Requirements**

- [ ] Filter tasks by status.
- [ ] Filter tasks by priority.
- [ ] Search task titles.
- [ ] Support multiple filters in one request.
- [ ] Support ascending and descending sorting by creation date.
- [ ] Validate query parameters.

### Feature 3: Task Statistics

**Endpoint:** `GET /api/tasks/stats`

Example response:

```json
{
  "total": 20,
  "pending": 8,
  "inProgress": 5,
  "completed": 7,
  "highPriority": 4
}
```

**Implementation Requirements**

- [ ] Calculate statistics dynamically from the task collection.
- [ ] Do not hardcode statistical values.
- [ ] Ensure statistics reflect the current task data.

---

## 4. Node.js and Express Engineering Requirements

The project must demonstrate practical understanding of the following concepts.

| Concept | Implementation |
|:---|:---|
| Modules | Separate files using imports and exports |
| TypeScript | Interfaces, types and type-safe functions |
| Express Routing | Separate route files |
| Middleware | Request logging and validation |
| Asynchronous Operations | At least one asynchronous service operation |
| Error Handling | Centralized error-handling middleware |
| HTTP | Correct methods, status codes and responses |
| Node.js Modules | Use `node:crypto` for UUID generation |
| Environment Variables | Configurable server port |
| File System | Optional JSON persistence using `node:fs/promises` |

### Custom Request Logging Middleware

Implement custom middleware that logs:

1. HTTP method
2. Request URL
3. Response status code
4. Request duration

**Example output:**

```text
GET /api/tasks 200 12ms
POST /api/tasks 201 8ms
GET /api/tasks/invalid-id 404 5ms
```

**Learning Objective:** Understand how middleware participates in the Express request-response lifecycle.

---

## 5. Application Architecture

Organize the application into separate layers, each with a clearly defined responsibility.

| Layer | Responsibility |
|:---|:---|
| `routes` | Define endpoints and connect requests to controllers |
| `controllers` | Handle incoming requests and prepare HTTP responses |
| `services` | Contain business logic and task operations |
| `middleware` | Execute shared logic before or after request handling |
| `types` | Define application data structures and TypeScript types |
| `config` | Manage application configuration and environment variables |
| `errors` | Define and manage application errors |
| `utils` | Contain reusable helper functions |
| `app.ts` | Configure Express, middleware and routes |
| `server.ts` | Start the HTTP server and listen on the configured port |

### Architecture Understanding

You should be able to explain:

- Why are routes and controllers separate?
- Why does business logic belong in services rather than controllers?
- How does middleware participate in request processing?
- Why are TypeScript interfaces and types useful?
- Why does Express configuration belong in `app.ts`?
- Why does server startup belong in `server.ts`?

**The objective is not just to make the API work, but to understand why the application is structured this way.**

---

## 6. Project Completion Checklist

### Functional Requirements

- [ ] Create a task.
- [ ] Retrieve all tasks.
- [ ] Retrieve a task by ID.
- [ ] Update a task.
- [ ] Delete a task.
- [ ] Filter tasks by status.
- [ ] Filter tasks by priority.
- [ ] Search task titles.
- [ ] Combine multiple filters.
- [ ] Sort tasks by creation date.
- [ ] Generate dynamic task statistics.

### Node.js and Express

- [ ] Use separate modules.
- [ ] Implement TypeScript interfaces and types.
- [ ] Create separate Express route files.
- [ ] Implement controllers and services.
- [ ] Implement custom request logging middleware.
- [ ] Implement request validation.
- [ ] Implement centralized error handling.
- [ ] Use asynchronous operations.
- [ ] Generate UUIDs using `node:crypto`.
- [ ] Configure the server using environment variables.
- [ ] Understand the difference between `app.ts` and `server.ts`.

### Testing and Documentation

- [ ] Test all endpoints using Postman or Thunder Client.
- [ ] Test successful requests.
- [ ] Test invalid input.
- [ ] Test nonexistent task IDs.
- [ ] Verify HTTP status codes.
- [ ] Document available endpoints.
- [ ] Document setup instructions.
- [ ] Provide an `.env.example` file.

### Optional Extension

- [ ] Implement JSON file persistence using `node:fs/promises`.

---

## 7. Development Commands

### Initialize a Node.js Project

| Command | Purpose |
|:---|:---|
| `npm init -y` | Creates `package.json` |
| `npm install` | Installs dependencies listed in `package.json` |
| `npm install express` | Installs Express as a production dependency |
| `npm install -D typescript` | Installs TypeScript as a development dependency |

### Git and GitHub Setup

Run these commands from the project root.

```bash
git init
git remote -v
git remote add origin https://github.com/arooba-zaman1211/focusboard-api.git
git branch -M main
git add .
git status
git commit -m "Initial commit: FocusBoard API"
git push -u origin main
```

**Note:**
- If Git is already initialized, do not run `git init` again.
- If `origin` already exists, do not add it again.
- Ensure `.env`, `node_modules/` and `dist/` are excluded through `.gitignore`.
- Keep `package-lock.json` tracked.

### Future Git Updates

```bash
git add .
git commit -m "Describe your changes"
git push
```

---

## 8. Final Learning Objectives

By completing FocusBoard API, you should gain practical experience in:

1. Building REST APIs using Node.js and Express.
2. Writing structured, type-safe TypeScript applications.
3. Understanding modular application architecture.
4. Working with HTTP requests and responses.
5. Implementing middleware and centralized error handling.
6. Handling asynchronous operations.
7. Validating and processing incoming data.
8. Using Node.js built-in modules.
9. Testing and documenting backend APIs.
10. Managing projects using Git and GitHub.

### Definition of Done

The project is complete when you have a working, documented and tested REST API with:

- All required task-management features.
- Clean separation of application responsibilities.
- Reliable validation and error handling.
- Appropriate HTTP responses.
- A clear and understandable project structure.

**Phase 1 Goal:** Build a strong Node.js, TypeScript and Express foundation before moving to PostgreSQL, authentication and more advanced production engineering.