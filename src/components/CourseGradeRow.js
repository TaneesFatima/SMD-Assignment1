import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import GradePicker from "./GradePicker";
import { colors } from "../theme/colors";

/**
 * One editable row in the SGPA Calculator's course list: name, credit hours,
 * a grade picker, and a remove button. `onChange` receives the whole updated
 * row object so the parent screen stays the single source of truth for the list.
 */
export default function CourseGradeRow({ row, onChange, onRemove }) {
  return (
    <View style={styles.card}>
      <View style={styles.topLine}>
        <TextInput
          style={styles.nameInput}
          value={row.name}
          onChangeText={(text) => onChange({ ...row, name: text })}
          placeholder="Course name"
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity onPress={onRemove} style={styles.removeBtn}>
          <Text style={styles.removeText}>✕</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.creditRow}>
        <Text style={styles.creditLabel}>Credit Hours</Text>
        <TextInput
          style={styles.creditInput}
          value={String(row.creditHours ?? "")}
          onChangeText={(text) => onChange({ ...row, creditHours: text.replace(/[^0-9]/g, "") })}
          keyboardType="number-pad"
          placeholder="3"
          placeholderTextColor={colors.textMuted}
          maxLength={2}
        />
      </View>

      <GradePicker value={row.grade} onChange={(grade) => onChange({ ...row, grade })} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  topLine: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  nameInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: "600",
    color: colors.textPrimary,
    paddingVertical: 4,
  },
  removeBtn: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.dangerBg,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  removeText: { color: colors.danger, fontSize: 13, fontWeight: "700" },
  creditRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  creditLabel: { fontSize: 12, color: colors.textSecondary, marginRight: 10 },
  creditInput: {
    width: 50,
    backgroundColor: colors.card,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 10,
    fontSize: 13,
    fontWeight: "700",
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    textAlign: "center",
  },
});
