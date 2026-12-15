# Architecture

## Current structure

| Path | Responsibility |
| --- | --- |
| `src/app/` | Expo Router entry point and stack layout. |
| `src/screens/TodayScreen.tsx` | Today screen composition and in-memory task state. |
| `src/features/tasks/components/` | Task list and individual task rows. |
| `src/features/tasks/types/` | The task model with an ID, title and completion flag. |
| `src/features/tasks/utils/` | Task completion logic, completion count and Jest tests. |
| `src/features/tasks/data/` | Sample tasks used to initialize the prototype. |

The root route renders `TodayScreen`. Tapping a task passes its ID to the screen, which updates React state through a pure helper and derives the completion count from the resulting list. The prototype reloads its sample tasks when the screen starts fresh.

## Next milestone

Keep routes focused on navigation and task behavior within `src/features/tasks`. Add local persistence alongside task creation so the first real task survives a restart. Keep storage calls out of presentation components such as `TaskItem` and `TaskList`. Record the storage implementation once agreed.
