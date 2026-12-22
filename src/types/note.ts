import type { Tag } from "./tag";

export type Note = {
  id: string,
  title: string,
  content: string,
  tag: Tag | null,
  isPinned: boolean,
  createdAt: string
};