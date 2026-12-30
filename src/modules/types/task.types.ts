export type Task = {
    id: string;
    title: string;
    description: string;
    status: "pending" | "in-progress" | "completed";
    priority: "low" | "medium" | "high";
    dueDate: string | null;
    createdAt: string;
    updatedAt: string;
}