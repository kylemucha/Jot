import type { Note } from "../types/note";

export const mockNotes: Note[] = [
  {
    id: "1",
    title: "TypeScript notes",
    content: "Learning types, unions, and typed arrays",
    tag: "Coding",
    isPinned: true,
    createdAt: "2026-12-21T12:00:00.0002",
  },
  {
    id: "2",
    title: "Project Ideas",
    content: "Something golf related",
    tag: "Ideas",
    isPinned: true,
    createdAt: "2026-12-18T12:00:00.0002",
  },
  {
    id: "3",
    title: "January Goals",
    content: "save money, allocate fun money",
    tag: "Personal",
    isPinned: false,
    createdAt: "2026-12-26T12:00:00.0002",
  },
  {
    id: "4",
    title: "Meeting notes",
    content: "apply to jobs and grad school",
    tag: "Work",
    isPinned: false,
    createdAt: "2026-12-15T12:00:00.0002",
  },
  {
    id: "5",
    title: "Random Thoughts",
    content: "Look at some more fits for going out with Amelia",
    tag: null,
    isPinned: false,
    createdAt: "2026-12-27T12:00:00.0002",
  },
];
