import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite";

import { initializeTasks } from "@/features/tasks/data/task.storage";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName="taskivate.db" onInit={initializeTasks}>
      <Stack screenOptions={{ headerShown: false }} />
    </SQLiteProvider>
  );
}
