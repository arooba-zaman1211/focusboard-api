import type { Task } from "../../types/task.types.js";
import { loadTasks, saveTasks } from "../../../utils/task-storage.js";

// Create a task
export async function createTask(task: Task): Promise<Task> {
    const tasks = await loadTasks();
    tasks.push(task);
    await saveTasks(tasks);
    return task;
}
/**
 * export type Task = {
    id: string;
    title: string;
    description: string;
    status: "pending" | "in-progress" | "completed";
    priority: "low" | "medium" | "high";
    dueDate: string | null;
    createdAt: string;
    updatedAt: string;
}* */

// Retrieve all tasks
export type TaskQuery = {
    status?: Task["status"] | undefined;
    priority?: Task["priority"] | undefined;
    search?: string | undefined;
    sortBy?: "createdAt" | undefined;
    order?: "asc" | "desc" | undefined;
};

export async function getAllTasks(query: TaskQuery = {}): Promise<Task[]> {
    const { status, priority, search, sortBy, order = "asc" } = query;
    let filteredTasks = await loadTasks();

    // 1. Filter by status
    if (status) {
        filteredTasks = filteredTasks.filter((task) => task.status === status);
    }

    // 2. Filter by priority
    if (priority) {
        filteredTasks = filteredTasks.filter((task) => task.priority === priority);
    }

    // 3. Search task titles (case-insensitive)
    if (search) {
        const keyword = search.toLowerCase();
        filteredTasks = filteredTasks.filter((task) =>
            task.title.toLowerCase().includes(keyword)
        );
    }

    // 4. Sort by createdAt (ascending or descending)
    if (sortBy === "createdAt") {
        filteredTasks.sort((a, b) => {
            const timeA = new Date(a.createdAt).getTime();
            const timeB = new Date(b.createdAt).getTime();
            return order === "desc" ? timeB - timeA : timeA - timeB;
        });
    }

    return filteredTasks;
}

// Retrieve a single task
export async function getTaskById(id: string): Promise<Task | null> {
    const tasks = await loadTasks();
    return tasks.find((task) => task.id === id) ?? null;
}

// Update a task (merges partial updates, locks id & createdAt, updates updatedAt)
export async function updateTask(id: string, updates: Partial<Task>): Promise<Task | null> {
    const tasks = await loadTasks();
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
        return null;
    }

    const existingTask = tasks[index]!;

    // Strip out id and createdAt so users cannot modify them
    const { id: _ignoredId, createdAt: _ignoredCreatedAt, ...safeUpdates } = updates;

    const updatedTask: Task = {
        ...existingTask,
        ...safeUpdates,
        id: existingTask.id,
        createdAt: existingTask.createdAt,
        updatedAt: new Date().toISOString()
    };

    tasks[index] = updatedTask;
    await saveTasks(tasks);

    return updatedTask;
}

// Delete a task
export async function deleteTask(id: string): Promise<Task | null> {
    const tasks = await loadTasks();
    const index = tasks.findIndex((task) => task.id === id);

    if (index === -1) {
        return null;
    }

    const [deletedTask] = tasks.splice(index, 1);
    await saveTasks(tasks);

    return deletedTask ?? null;
}

// Retrive the stats 

export type Stats = {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
    highPriority: number;
};

export async function getStats(): Promise<Stats> {
    const tasks = await loadTasks();

    return {
        total: tasks.length,
        pending: tasks.filter((task) => task.status === "pending").length,
        inProgress: tasks.filter((task) => task.status === "in-progress").length,
        completed: tasks.filter((task) => task.status === "completed").length,
        highPriority: tasks.filter((task) => task.priority === "high").length,
    };
}