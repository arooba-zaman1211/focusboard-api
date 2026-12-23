Phase 1 practical project: FocusBoard API
Node.js + TypeScript
 Express
 PostgreSQL not required

Project: Build a REST API for a personal task and study planner.

Imagine a user wants to manage their learning goals, daily tasks, priorities and progress. Your backend will provide the API that a frontend could eventually consume.

This is deliberately not a full-stack project. Your responsibility is the backend.

1. Technology requirements       Technology	Purpose

Node.js	                         Runtime
TypeScript	                     Application language
Express.js	                     HTTP server and routing
Node.js built-in modules	     File system, events, paths
npm	Package management
Git + GitHub	                 Version control
Postman or Thunder Client	     API testing

Storage: Start with an in-memory array. Later, you can optionally persist data in a JSON file using fs/promises.

Do not use PostgreSQL, MongoDB, Prisma, TypeORM or NestJS yet.

2. Functional requirements
Your API must support the following features.

Feature 1 — Task management (CRUD)
A task should have this structure:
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


Implement these endpoints:

Method	Endpoint	    Function
POST	/api/tasks	    Create a task
GET	    /api/tasks	    Get all tasks
GET	    /api/tasks/:id	Get one task
PATCH	/api/tasks/:id	Update a task
DELETE	/api/tasks/:id	Delete a task

Requirements:
- Generate unique IDs.
- Automatically generate timestamps.
- Don't allow invalid status or priority values.
- Return appropriate HTTP status codes.
- Handle nonexistent task IDs.
- Don't allow users to change id or createdAt.

Feature 2 — Filtering and searching
Your users should be able to filter tasks.

Implement:
Endpoint	Expected behaviour
GET /api/tasks?status=pending	Filter by status
GET /api/tasks?priority=high	Filter by priority
GET /api/tasks?search=node	Search task titles
GET /api/tasks?status=pending&priority=high	Combine filters
You should also support sorting by creation date.

Feature 3 — Task statistics
Create:

GET /api/tasks/stats

It should return something like:
{
  "total": 20,
  "pending": 8,
  "inProgress": 5,
  "completed": 7,
  "highPriority": 4
}


Calculate these values dynamically from your task collection.

Don't hardcode them.

3. Node.js and Express engineering requirements
This is where the actual learning happens.

Your application must demonstrate these concepts:
Concept	            Your implementation
Modules	            Separate files and imports/exports
TypeScript	        Interfaces, types, type-safe functions
Express routing 	Separate route files
Middleware	        Request logging and validation
Async operations	At least one asynchronous service    operation
Error handling	    Centralized error-handling middleware
HTTP	            Correct methods, status codes and responses
Node.js modules	    Use node:crypto for UUID generation
Environment variables Configurable server port
File system	        Optional JSON persistence extension

I also want you to use a custom middleware that logs:
- HTTP method
- Request URL
- Response status code
- Request duration
This will give you practical experience with the request-response lifecycle

Understand the responsibility of each layer:
- Routes: Which endpoint receives the request?
- Controllers: What should happen with the request and response?
- Services: Where does the actual business logic live?
- Middleware: What should happen before or after a request?
- Types: What data structures and types does the application use?
- App: How are Express and its middleware configured?
- Server: How does the application start listening?
You should be able to explain why these responsibilities are separated.

Command	                  Purpose
npm init -y              	Creates package.json
npm install	              Installs dependencies listed in package.json
npm install express	      Installs Express and adds it to dependencies
npm install -D typescript	Installs TypeScript as a development dependency