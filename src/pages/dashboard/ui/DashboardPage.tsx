import type { Task } from "@/entities/task";
import { TaskCard } from "@/entities/task";
import {
  TaskFilter,
  filterAtom,
  isAddModalOpenAtom,
  searchAtom,
} from "@/features/task-filter";
import { AddTaskForm } from "@/features/task-mutations";
import {
  useDeleteTaskMutation,
  useTasksQuery,
  useToggleTaskMutation,
  useUpdateMutation,
} from "@/features/task-mutations/hooks";
import { useAtomValue, useSetAtom } from "jotai";
import React from "react";
import {
  ActivityIndicator,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export function DashboardPage() {
  const { data: tasks = [], isLoading, isError, error } = useTasksQuery();

  const { mutate: toggleTask, variables: togglingVars } =
    useToggleTaskMutation();
  const { mutate: deleteTask, variables: deletingId } = useDeleteTaskMutation();
  const { mutate: updateTask } = useUpdateMutation();

  const filter = useAtomValue(filterAtom);
  const search = useAtomValue(searchAtom);
  const setIsModalOpen = useSetAtom(isAddModalOpenAtom);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesFilter =
      filter === "all" ||
      (filter === "done" && task.completed) ||
      (filter === "pending" && !task.completed);
    return matchesSearch && matchesFilter;
  });

  const totalCount = tasks.length;
  const doneCount = tasks.filter((t) => t.completed).length;
  const pendingCount = totalCount - doneCount;

  const renderItem = ({ item }: { item: Task }) => (
    <TaskCard
      task={item}
      onToggle={() => toggleTask({ id: item.id, completed: !item.completed })}
      onDelete={deleteTask}
      onUpdate={updateTask}
      isDeleting={deletingId === item.id}
      isToggling={togglingVars?.id === item.id}
    />
  );

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Task Manager</Text>
            <Pressable
              onPress={() => setIsModalOpen(true)}
              style={styles.addBtn}
            >
              <Text style={styles.addBtnText}>+ New task</Text>
            </Pressable>
          </View>

          <View style={styles.statsRow}>
            {[
              { label: "Total", value: totalCount, color: "#111827" },
              { label: "Completed", value: doneCount, color: "#16a34a" },
              { label: "Pending", value: pendingCount, color: "#b45309" },
            ].map(({ label, value, color }) => (
              <View key={`stat-${label}`} style={styles.statCard}>
                <Text style={styles.statLabel}>{label}</Text>
                <Text style={[styles.statValue, { color }]}>{value}</Text>
              </View>
            ))}
          </View>

          <TaskFilter />

          {isLoading && (
            <View style={styles.center}>
              <ActivityIndicator size="large" color="#2563eb" />
              <Text style={styles.loadingText}>Loading tasks...</Text>
            </View>
          )}

          {isError && (
            <View style={styles.errorBox}>
              <Text style={styles.errorTitle}>Failed to load tasks</Text>
              <Text style={styles.errorText}>{error?.message}</Text>
            </View>
          )}

          {!isLoading && !isError && (
            <FlatList
              data={filteredTasks}
              keyExtractor={(item, index) => `task-${item.id}-${index}`}
              renderItem={renderItem}
              ListEmptyComponent={
                <View style={styles.center}>
                  <Text style={styles.emptyText}>No tasks found</Text>
                </View>
              }
              ListFooterComponent={
                <Text style={styles.footer}>
                  Showing {filteredTasks.length} of {totalCount} tasks
                </Text>
              }
              ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
              contentContainerStyle={styles.listContent}
              keyboardDismissMode="on-drag"
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            />
          )}
        </View>

        <AddTaskForm />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 46,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#111827",
  },
  addBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  addBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    padding: 12,
  },
  statLabel: {
    fontSize: 11,
    color: "#9ca3af",
    marginBottom: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "600",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 48,
    gap: 8,
  },
  loadingText: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 8,
  },
  errorBox: {
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 10,
    padding: 16,
    marginBottom: 12,
  },
  errorTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#b91c1c",
    marginBottom: 4,
  },
  errorText: {
    fontSize: 13,
    color: "#ef4444",
  },
  listContent: {
    paddingBottom: 24,
  },
  emptyText: {
    fontSize: 14,
    color: "#9ca3af",
  },
  footer: {
    fontSize: 12,
    color: "#9ca3af",
    textAlign: "center",
    marginTop: 12,
  },
});
