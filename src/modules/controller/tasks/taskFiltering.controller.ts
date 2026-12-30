/**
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

 */
import type { Request, Response } from "express";
import type { Task } from "../../types/task.types.js";

import { getAllTasks} from "../../service/tasks/task.service.js";

export type TaskQuery = {
    status?: Task["status"] | undefined;
    priority?: Task["priority"] | undefined;
    search?: string | undefined;
    sortBy?: "createdAt" | undefined;
    order?: "asc" | "desc" | undefined;
};


const VALID_STATUSES: Task["status"][] = ["pending", "in-progress", "completed"];
const VALID_PRIORITIES: Task["priority"][] = ["low", "medium", "high"];

export const getAllTasksController = async (
    req: Request<{}, {}, {}, TaskQuery>,
    res: Response
): Promise<void> => {
    const { status, priority, search, sortBy, order } = req.query;

    if (status && !VALID_STATUSES.includes(status)) {
        res.status(400).json({ message: `Invalid status. Allowed: ${VALID_STATUSES.join(", ")}` });
        return;
    }

    if (priority && !VALID_PRIORITIES.includes(priority)) {
        res.status(400).json({ message: `Invalid priority. Allowed: ${VALID_PRIORITIES.join(", ")}` });
        return;
    }

    if (sortBy && sortBy !== "createdAt") {
        res.status(400).json({ message: "Invalid sortBy. Only 'createdAt' is supported" });
        return;
    }

    if (order && order !== "asc" && order !== "desc") {
        res.status(400).json({ message: "Invalid order. Allowed: 'asc', 'desc'" });
        return;
    }

    const tasks = await getAllTasks({ status, priority, search, sortBy, order });

    res.status(200).json({ message: "Tasks retrieved successfully", tasks });
};