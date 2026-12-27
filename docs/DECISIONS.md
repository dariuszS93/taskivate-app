# Engineering decisions

## Keep the MVP local-first

The core task workflow will work without connectivity or an account. Persist tasks on the device so users can return to their lists without relying on a server. Accounts and cloud sync are later product decisions.

## Use SQLite for on-device task storage

TASK-005 uses `expo-sqlite` to store task titles and completion status across restarts. SQLite provides local persistence and lets later MVP features update and query individual tasks. The storage module owns the schema and translates database rows into the app's `Task` model.

## Require only a task title

Quick capture is a core workflow. Allow users to add a task with a title alone and supply notes, a due date or a priority when those details help. Treat the due date and priority as separate inputs so users can express urgency and importance independently.

## Keep routing and task logic separate

Use Expo Router for navigation in `src/app`. Keep task behavior in the feature directory so screens can share it and unit tests can exercise task rules without rendering the UI.

## Start smart planning with deterministic rules

Once the MVP supports planning inputs, use deadlines, priorities, available time and estimated duration to try predictable suggestions. Evaluate an AI model if a specific task would benefit in a measurable way.
