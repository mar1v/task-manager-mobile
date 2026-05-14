import { isAddModalOpenAtom } from "@/features/task-filter/model/filterAtoms";
import { useAtom } from "jotai";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useCreateTaskMutation } from "../hooks";

export function AddTaskForm() {
  const [isOpen, setIsOpen] = useAtom(isAddModalOpenAtom);
  const [title, setTitle] = useState("");

  const { mutate: createTask, isPending: isCreating } = useCreateTaskMutation();

  const handleSubmit = () => {
    const trimmed = title.trim();
    if (!trimmed) return;

    createTask({ title: trimmed, completed: false, userId: 1 });
    setTitle("");
    setIsOpen(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTitle("");
  };

  return (
    <Modal
      visible={isOpen}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <Pressable style={styles.overlay} onPress={handleClose}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <Pressable style={styles.modal} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.title}>New task</Text>

            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="What needs to be done?"
              placeholderTextColor="#9ca3af"
              style={styles.input}
              autoFocus
              onSubmitEditing={handleSubmit}
              returnKeyType="done"
            />

            <Text style={styles.hint}>
              Task will appear instantly (optimistic update)
            </Text>

            <View style={styles.buttons}>
              <Pressable onPress={handleClose} style={styles.cancelBtn}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </Pressable>

              <Pressable
                onPress={handleSubmit}
                disabled={!title.trim() || isCreating}
                style={[
                  styles.submitBtn,
                  (!title.trim() || isCreating) && styles.submitBtnDisabled,
                ]}
              >
                <Text style={styles.submitBtnText}>
                  {isCreating ? "Saving..." : "Add task"}
                </Text>
              </Pressable>
            </View>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  modal: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#1f2937",
  },
  hint: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 8,
  },
  buttons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
    marginTop: 16,
  },
  cancelBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  cancelBtnText: {
    fontSize: 14,
    color: "#6b7280",
  },
  submitBtn: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  submitBtnDisabled: {
    opacity: 0.4,
  },
  submitBtnText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#ffffff",
  },
});
