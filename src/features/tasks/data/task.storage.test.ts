/** @jest-environment node */

import type { SQLiteDatabase } from "expo-sqlite";
import { mkdtempSync, rmSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";

import {
  initializeTasks,
  insertTask,
  loadTasks,
  toggleStoredTask,
} from "./task.storage";

async function withDatabase<T>(
  filename: string,
  run: (db: SQLiteDatabase) => Promise<T>,
): Promise<T> {
  const sqlite = new DatabaseSync(filename);

  // Bridge the methods used by task storage to the SQLite engine in Node.
  const db = {
    async execAsync(sql: string) {
      sqlite.exec(sql);
    },
    async getAllAsync<T>(sql: string, ...params: SQLInputValue[]) {
      return sqlite.prepare(sql).all(...params) as T[];
    },
    async runAsync(sql: string, ...params: SQLInputValue[]) {
      const { changes, lastInsertRowid } = sqlite.prepare(sql).run(...params);
      return {
        changes: Number(changes),
        lastInsertRowId: Number(lastInsertRowid),
      };
    },
  } as SQLiteDatabase;

  try {
    return await run(db);
  } finally {
    sqlite.close();
  }
}

it("keeps the task title and completion status after reopening SQLite", async () => {
  const directory = mkdtempSync(join(tmpdir(), "taskivate-test-"));
  const filename = join(directory, "tasks.db");
  const title = "Review today's tasks";

  try {
    const task = await withDatabase(filename, async (db) => {
      await initializeTasks(db);
      const task = await insertTask(db, title);
      await toggleStoredTask(db, task.id);
      return task;
    });

    await withDatabase(filename, async (db) => {
      await initializeTasks(db);
      expect(await loadTasks(db)).toEqual([
        { id: task.id, title, completed: true },
      ]);
    });
  } finally {
    rmSync(filename, { force: true });
    rmdirSync(directory);
  }
});
