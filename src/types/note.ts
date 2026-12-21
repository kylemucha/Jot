import type { Tag } from "./tag";

export type Note = {
  id: string,
  title: string,
  content: string,
  tag: Tag,
  isPinned: boolean,
  createdAt: string
};