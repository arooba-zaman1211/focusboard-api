import { z } from "zod";

export const createTaskSchema = z.object({
    title: z.string().min(1, "Title is required"),
    description: z.string().min(1, "Description is required"),
    status: z.enum(["pending", "in-progress", "completed"]).default("pending"),
    priority: z.enum(["low", "medium", "high"]).default("medium"),
    dueDate: z.string().min(1, "Due date is required"),
});

// .partial() makes every field optional for PATCH updates
export const updateTaskSchema = createTaskSchema.partial();
