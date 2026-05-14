import React, { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import type { Task } from "../model/types";

interface TaskCardProps {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onUpdate: (args: {
    id: number;
    dto: { title?: string; completed?: boolean };
  }) => void;
  isDeleting?: boolean;
  isToggling?: boolean;
}

export function TaskCard({
  task,
  onToggle,
  onDelete,
  onUpdate,
  isDeleting,
  isToggling,
}: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.title);

  const handleEdit = () => {
    const trimmed = editValue.trim();
    if (!trimmed || trimmed === task.title) {
      setIsEditing(false);
      setEditValue(task.title);
      return;
    }
    onUpdate({ id: task.id, dto: { title: trimmed } });
    setIsEditing(false);
  };

  return (
    <View style={[styles.card, isDeleting && styles.cardDeleting]}>
      <Pressable
        onPress={() => onToggle(task.id)}
        disabled={isToggling}
        style={[styles.checkbox, task.completed && styles.checkboxDone]}
        accessibilityLabel={
          task.completed ? "Mark as incomplete" : "Mark as complete"
        }
      >
        {task.completed && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      <Pressable
        onPress={() => {
          setEditValue(task.title);
          setIsEditing(true);
        }}
        style={styles.editBtn}
        accessibilityLabel="Edit task"
      >
        <Text style={styles.editBtnText}>✏️</Text>
      </Pressable>

      {isEditing ? (
        <TextInput
          value={editValue}
          onChangeText={setEditValue}
          onBlur={handleEdit}
          onSubmitEditing={handleEdit}
          autoFocus
          style={styles.input}
          returnKeyType="done"
        />
      ) : (
        <Text
          style={[styles.title, task.completed && styles.titleDone]}
          numberOfLines={2}
        >
          {task.title}
        </Text>
      )}

      <View
        style={[
          styles.badge,
          task.completed ? styles.badgeDone : styles.badgePending,
        ]}
      >
        <Text
          style={[
            styles.badgeText,
            task.completed ? styles.badgeTextDone : styles.badgeTextPending,
          ]}
        >
          {task.completed ? "done" : "pending"}
        </Text>
      </View>

      <Pressable
        onPress={() => onDelete(task.id)}
        disabled={isDeleting}
        style={styles.deleteBtn}
        accessibilityLabel="Delete task"
      >
        <Text style={styles.deleteBtnText}>🗑️</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    marginBottom: 8,
    opacity: 1,
  },
  cardDeleting: {
    opacity: 0.4,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#d1d5db",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  checkboxDone: {
    backgroundColor: "#dcfce7",
    borderColor: "#4ade80",
  },
  checkmark: {
    fontSize: 12,
    color: "#16a34a",
    fontWeight: "bold",
  },
  editBtn: {
    padding: 4,
    flexShrink: 0,
  },
  editBtnText: {
    fontSize: 14,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#1f2937",
    borderBottomWidth: 1,
    borderBottomColor: "#3b82f6",
    paddingVertical: 2,
  },
  title: {
    flex: 1,
    fontSize: 14,
    color: "#1f2937",
  },
  titleDone: {
    textDecorationLine: "line-through",
    color: "#9ca3af",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    flexShrink: 0,
  },
  badgeDone: {
    backgroundColor: "#f0fdf4",
  },
  badgePending: {
    backgroundColor: "#fffbeb",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "500",
  },
  badgeTextDone: {
    color: "#15803d",
  },
  badgeTextPending: {
    color: "#b45309",
  },
  deleteBtn: {
    padding: 4,
    flexShrink: 0,
  },
  deleteBtnText: {
    fontSize: 14,
  },
});
