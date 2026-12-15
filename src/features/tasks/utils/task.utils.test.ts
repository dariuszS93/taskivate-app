import type { Task } from "../types/task.types";
import { countCompletedTasks, toggleTaskCompletion } from "./task.utils";

const pendingTask: Task = { id: "1", title: "Task 1", completed: false };
const completedTask: Task = { id: "2", title: "Task 2", completed: true };
const tasks = [pendingTask, completedTask];

describe("toggleTaskCompletion", () => {
  it("completes the matching task without mutating the original", () => {
    const updatedTasks = toggleTaskCompletion(tasks, pendingTask.id);

    expect(updatedTasks).not.toBe(tasks);
    expect(updatedTasks[0]).toEqual({ ...pendingTask, completed: true });
    expect(updatedTasks[1]).toBe(completedTask);
    expect(pendingTask.completed).toBe(false);
  });

  it("reopens a completed task", () => {
    const updatedTasks = toggleTaskCompletion(tasks, completedTask.id);

    expect(updatedTasks[0]).toBe(pendingTask);
    expect(updatedTasks[1]).toEqual({ ...completedTask, completed: false });
    expect(completedTask.completed).toBe(true);
  });

  it("leaves tasks unchanged when the ID is unknown", () => {
    expect(toggleTaskCompletion(tasks, "unknown")).toEqual(tasks);
  });
});

describe("countCompletedTasks", () => {
  it("counts only completed tasks", () => {
    expect(countCompletedTasks(tasks)).toBe(1);
  });

  it("returns zero for an empty list", () => {
    expect(countCompletedTasks([])).toBe(0);
  });
});
