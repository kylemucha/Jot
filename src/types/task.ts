import type { Tag } from "./tag";

export type Task = {
  id: string,
  task: string,
  tag: Tag | null
  isCompleted: boolean,
  createdAt: string
};