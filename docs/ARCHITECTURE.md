# Architecture

## Current structure

| Path | Responsibility |
| --- | --- |
| `src/app/` | Expo Router entry point, stack layout and SQLite provider. |
| `src/screens/TodayScreen.tsx` | Task form, list state, loading and write feedback. |
| `src/features/tasks/components/` | Task list and individual task rows. |
| `src/features/tasks/types/` | The task model with an ID, title and completion flag. |
| `src/features/tasks/utils/` | Task completion logic, completion count and Jest tests. |
| `src/features/tasks/data/task.storage.ts` | SQLite schema initialization, reads, inserts and completion updates. |

## Task data flow

The root layout opens `taskivate.db` through `SQLiteProvider` and creates the `tasks` table if needed. The screen reads the saved list on mount. A fresh database starts with an empty list.

The storage module trims titles, rejects blank input and binds user values as SQL parameters. SQLite stores numeric IDs and completion flags as `0` or `1`. The storage module exposes them to the screen as string IDs and booleans.

Adding a task or changing its status writes to SQLite before updating React state. The screen keeps one write in flight and derives the completion count from the displayed list. `TaskItem` and `TaskList` render the current data and report taps through callbacks.

## Next milestone

Add editing and deletion through the task storage module. Keep schema changes compatible with existing task data when adding fields.
