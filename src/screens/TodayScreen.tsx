import { TaskList } from "@/features/tasks/components/TaskList";
import {
  insertTask,
  loadTasks,
  toggleStoredTask,
} from "@/features/tasks/data/task.storage";
import { Task } from "@/features/tasks/types/task.types";
import {
  countCompletedTasks,
  toggleTaskCompletion,
} from "@/features/tasks/utils/task.utils";
import { useSQLiteContext } from "expo-sqlite";
import { useEffect, useRef, useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function TodayScreen() {
  const db = useSQLiteContext();
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [title, setTitle] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [saveError, setSaveError] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const writeInProgress = useRef(false);

  useEffect(() => {
    let active = true;

    loadTasks(db)
      .then((savedTasks) => {
        if (active) setTasks(savedTasks);
      })
      .catch(() => {
        if (active) setLoadError(true);
      });

    return () => {
      active = false;
    };
  }, [db, loadAttempt]);

  async function save(change: () => Promise<void>, errorMessage: string) {
    if (writeInProgress.current) return;

    writeInProgress.current = true;
    setIsSaving(true);
    setSaveError("");

    try {
      await change();
    } catch {
      setSaveError(errorMessage);
    } finally {
      writeInProgress.current = false;
      setIsSaving(false);
    }
  }

  function handleAddTask() {
    if (!title.trim()) return;

    void save(async () => {
      const task = await insertTask(db, title);
      setTasks((currentTasks) => [...(currentTasks ?? []), task]);
      setTitle("");
    }, "Failed to save the new task. Please try again.");
  }

  function handleToggleTask(id: string) {
    void save(async () => {
      await toggleStoredTask(db, id);
      setTasks((current) => toggleTaskCompletion(current ?? [], id));
    }, "Could not update the task. Please try again.");
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.appName}>Taskivate</Text>
          <Text style={styles.title}>Today </Text>
          {tasks !== null && (
            <Text style={styles.subtitle}>
              {countCompletedTasks(tasks)} of {tasks.length} tasks completed
            </Text>
          )}
        </View>

        <View style={styles.taskList}>
          {loadError ? (
            <>
              <Text>Could not load tasks.</Text>
              <Button
                title="Retry"
                onPress={() => {
                  setLoadError(false);
                  setLoadAttempt((attempt) => attempt + 1);
                }}
              />
            </>
          ) : tasks === null ? (
            <Text>Loading tasks...</Text>
          ) : (
            <>
              <TextInput
                accessibilityLabel="Task title"
                placeholder="Task title"
                value={title}
                onChangeText={setTitle}
                editable={!isSaving}
                returnKeyType="done"
                onSubmitEditing={handleAddTask}
                style={styles.titleInput}
              />
              <Button
                title="Add Task"
                disabled={isSaving || !title.trim()}
                onPress={handleAddTask}
              />
              {saveError ? (
                <Text accessibilityRole="alert">{saveError}</Text>
              ) : null}
              {tasks.length === 0 ? (
                <Text style={styles.subtitle}>No tasks yet.</Text>
              ) : (
                <TaskList tasks={tasks} onToggle={handleToggleTask} />
              )}
            </>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FC",
  },
  content: {
    paddingBottom: 120,
  },
  header: {
    paddingTop: 32,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },
  appName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#6366F1",
    marginBottom: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 8,
  },
  taskList: {
    paddingHorizontal: 24,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    backgroundColor: "#FFFFFF",
  },
  addButton: {
    position: "absolute",
    bottom: 40,
    left: 24,
    right: 24,
    backgroundColor: "#6366F1",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  titleInput: {
    minHeight: 48,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    backgroundColor: "#FFFFFF",
    color: "#111827",
  },
});
