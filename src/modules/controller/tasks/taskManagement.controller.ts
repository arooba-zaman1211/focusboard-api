/**
 * POST | `/api/tasks` | Create a task |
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

 */

import type { Request, Response } from "express";
import type { Task } from "../../types/task.types.js";
import { v4 as uuidv4 } from "uuid";
import { createTask, getAllTasks, getTaskById, updateTask, deleteTask } from "../../service/tasks/task.service.js";
import { createTaskSchema, updateTaskSchema} from "../../validation/task.validation.js"; 
// create task
export const createTaskController = async (req: Request, res: Response): Promise<void> => {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({
            message: "Validation failed",
            errors: parsed.error.flatten().fieldErrors,
        });
        return;
    }

    // 2. Use validated data (status and priority automatically get defaults if omitted)
    const { title, description, status, priority, dueDate } = parsed.data;

    const task: Task = {
        id: uuidv4(),
        title,
        description,
        status,
        priority,
        dueDate,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    const newTask = await createTask(task);

    res.status(201).json({ message: "Task created successfully", task: newTask });
}
// get all tasks 
export const getAllTasksController = async (req: Request, res: Response): Promise<void> => {

    const tasks = await getAllTasks();

    res.status(200).json({ message: "Tasks retrieved successfully", tasks: tasks });
}
// get task by id
export const getTaskByIdController = async(req: Request, res: Response):Promise<void> => {
    const id = req.params.id as string;
    const task = await getTaskById(id as string);

    if (!task) {
        res.status(404).json({ message: "Task not found" });
        return;
    }

    res.status(200).json({ message: "Task retrieved successfully", task: task });
}
// update a task
export const updateTaskController = async(req: Request, res: Response):Promise<void> => {
    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) {
        res.status(400).json({
            message: "Validation failed",
            errors: parsed.error.flatten().fieldErrors,
        });
        return;
    }
    
    const id = req.params.id as string;
    const task = await updateTask(id, req.body as Task);

    if (!task) {
        res.status(404).json({ message: "Task not found" });
        return;
    }

    res.status(200).json({ message: "Task updated successfully", task: task });
}
// delete a task
export const deleteTaskController = async(req: Request, res: Response):Promise<void> => {
    const id = req.params.id as string;
    const task = await deleteTask(id as string);

    if (!task) {
        res.status(404).json({ message: "Task not found" });
        return;
    }
    
    res.status(200).json({
        message: "Task deleted successfully",
        task
    });
    
}
