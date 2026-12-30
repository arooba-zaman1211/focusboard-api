/**
 * POST | /api/tasks | Create a task |
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a single task |
| PATCH | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

**Implementation Requirements**

- [ ] Generate unique IDs for every task.
- [ ] Generate createdAt and updatedAt automatically.
- [ ] Validate status and priority values.
- [ ] Return appropriate HTTP status codes.
- [ ] Handle nonexistent task IDs.
- [ ] Prevent users from modifying id and createdAt.
- [ ] Update updatedAt whenever a task is modified.

 */

import express from "express";
import type { Router as ExpressRouter } from "express";
import { createTaskController, getAllTasksController, getTaskByIdController, updateTaskController, deleteTaskController } from "../../controller/tasks/taskManagement.controller.js";

const taskManagementRouter: ExpressRouter = express.Router();

taskManagementRouter.post(
    "/",
    createTaskController
);

taskManagementRouter.get(
    "/",
    getAllTasksController
);

taskManagementRouter.get(
    "/:id",
    getTaskByIdController
);

taskManagementRouter.patch(
    "/:id",
    updateTaskController
);

taskManagementRouter.delete(
    "/:id",
    deleteTaskController
);

export default taskManagementRouter;