// This is a Node.js file system module using Promises so you 
// can use async/await instead of blocking your server while reading/writing files.
import { readFile, writeFile, mkdir } from "node:fs/promises";
// join (node:path): Safely glues folder and file names together using
//  the right slashes (\ on Windows, / on Mac/Linux).
import { join } from "node:path";
import type { Task } from "../modules/types/task.types.js";

// The process.cwd() function returns the current working directory of the Node.js process.
// The join function is used to join the current working directory with the data directory.
const DATA_DIRECTORY = join(process.cwd(), "src", "data", "tasks");
// The join function is used to join the data directory with the tasks.json file.
const FILE_PATH = join(DATA_DIRECTORY, "tasksData.json");

// Read tasks from JSON file
export async function loadTasks(): Promise<Task[]> {
    await mkdir(DATA_DIRECTORY, { recursive: true });

    try {
        const data = await readFile(FILE_PATH, "utf-8");
        const tasks: Task[] = JSON.parse(data);
        return tasks;
    } catch (error) {
        // 1. Handle ENOENT separately (file doesn't exist yet -> safe to create)
        if (
            typeof error === "object" &&
            error !== null &&
            "code" in error &&
            error.code === "ENOENT"// stands for "Error NO ENTry" (or "Error NO ENTity")—it is the standard operating system error code meaning "No such file or directory."
        ) {
            const emptyTasks: Task[] = [];

            await writeFile(
                FILE_PATH,
                JSON.stringify(emptyTasks, null, 2),
                "utf-8"
            );

            return emptyTasks;
        }

        // 2. Propagate other file and JSON errors (corrupted JSON, EACCES (In Node.js, this happens when the file or folder does exist, so it's not ENOENT, but the user account running your Node.js process is blocked from reading, writing, or opening it), etc.)
        throw error;
    }
}


// Save tasks to JSON file
export async function saveTasks(tasks: Task[]): Promise<void> {
    await mkdir(DATA_DIRECTORY, { recursive: true });

    // JSON.stringify(tasks, null, 2) converts your JavaScript tasks array into a 
    // cleanly formatted, readable JSON string so it can be written to 
    // tasksData.json
    const data = JSON.stringify(tasks, null, 2);

    await writeFile(FILE_PATH, data, "utf-8");
}