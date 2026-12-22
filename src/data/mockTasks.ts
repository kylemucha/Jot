import type { Task } from "../types/task"

export const mockTasks: Task[] = [
  {
    id: "1",
    task: "Finish Jot design",
    tag: "Coding",
    isCompleted: true,
    createdAt: "Monday"
  },
    {
    id: "2",
    task: "Learn TypeScript",
    tag: "Coding",
    isCompleted: false,
    createdAt: "Monday"
  },
    {
    id: "3",
    task: "Update Resume",
    tag: "Work",
    isCompleted: true,
    createdAt: "Wednesday"
  },
    {
    id: "4",
    task: "Go to driving range",
    tag: "Personal",
    isCompleted: false,
    createdAt: "Saturday"
  },
    {
    id: "5",
    task: "Clean desk",
    tag: null,
    isCompleted: false,
    createdAt: "Monday"
  }
];