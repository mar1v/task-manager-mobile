import type { FilterValue } from "@/entities/task";
import { useAtom } from "jotai";
import React from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { filterAtom, searchAtom } from "../model/filterAtoms";

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "done", label: "Done" },
];

export function TaskFilter() {
  const [filter, setFilter] = useAtom(filterAtom);
  const [search, setSearch] = useAtom(searchAtom);

  return (
    <View style={styles.container}>
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search tasks..."
        placeholderTextColor="#9ca3af"
        style={styles.searchInput}
        clearButtonMode="while-editing"
      />

      <View style={styles.filterRow}>
        {FILTER_OPTIONS.map(({ value, label }) => (
          <Pressable
            key={value}
            onPress={() => setFilter(value)}
            style={[
              styles.filterBtn,
              filter === value && styles.filterBtnActive,
            ]}
          >
            <Text
              style={[
                styles.filterBtnText,
                filter === value && styles.filterBtnTextActive,
              ]}
            >
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
    marginBottom: 12,
  },
  searchInput: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#1f2937",
  },
  filterRow: {
    flexDirection: "row",
    backgroundColor: "#f3f4f6",
    borderRadius: 10,
    padding: 4,
    gap: 4,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: "center",
  },
  filterBtnActive: {
    backgroundColor: "#ffffff",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  filterBtnText: {
    fontSize: 13,
    color: "#6b7280",
    fontWeight: "500",
  },
  filterBtnTextActive: {
    color: "#111827",
  },
});
