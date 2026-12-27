import type { SQLiteDatabase } from "expo-sqlite";

import type { Task } from "../types/task.types";

type TaskRow = {
  id: number;
  title: string;
  completed: 0 | 1;
};

export async function initializeTasks(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL CHECK (length(trim(title)) > 0),
      completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1))
    );
  `);
}

export async function loadTasks(db: SQLiteDatabase): Promise<Task[]> {
  const rows = await db.getAllAsync<TaskRow>(
    "SELECT id, title, completed FROM tasks ORDER BY id ASC",
  );

  return rows.map(({ id, title, completed }) => ({
    id: String(id),
    title,
    completed: completed === 1,
  }));
}

export async function insertTask(
  db: SQLiteDatabase,
  rawTitle: string,
): Promise<Task> {
  const title = rawTitle.trim();

  if (!title) {
    throw new Error("A task title is required.");
  }

  const result = await db.runAsync(
    "INSERT INTO tasks (title) VALUES (?)",
    title,
  );

  return {
    id: String(result.lastInsertRowId),
    title,
    completed: false,
  };
}

export async function toggleStoredTask(
  db: SQLiteDatabase,
  id: string,
): Promise<void> {
  const result = await db.runAsync(
    "UPDATE tasks SET completed = 1 - completed WHERE id = ?",
    id,
  );

  if (result.changes !== 1) {
    throw new Error("Task was not found.");
  }
}
