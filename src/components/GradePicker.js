import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors, gradeColor } from "../theme/colors";

const GRADES = ["A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D", "F"];

/** Horizontal chip picker for a letter grade — used in the SGPA calculator rows. */
export default function GradePicker({ value, onChange }) {
  return (
    <View style={styles.row}>
      {GRADES.map((g) => {
        const active = value === g;
        return (
          <TouchableOpacity
            key={g}
            style={[
              styles.chip,
              active && { backgroundColor: gradeColor(g), borderColor: gradeColor(g) },
            ]}
            onPress={() => onChange(g)}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{g}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap" },
  chip: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    marginRight: 6,
    marginBottom: 6,
  },
  chipText: { fontSize: 12, fontWeight: "700", color: colors.textSecondary },
  chipTextActive: { color: colors.white },
});
