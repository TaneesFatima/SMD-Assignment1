import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

/**
 * Labeled input with inline validation feedback (requirement G — Form/Input).
 * `error` is passed down from the screen's form state, so the same field
 * renders differently (red border + message) purely from data/props.
 */
export default function FormField({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  multiline = false,
  maxLength,
  keyboardType = "default",
}) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
          error && styles.inputError,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        multiline={multiline}
        maxLength={maxLength}
        keyboardType={keyboardType}
        textAlignVertical={multiline ? "top" : "center"}
      />
      <View style={styles.footer}>
        {error ? <Text style={styles.error}>{error}</Text> : <View />}
        {maxLength ? (
          <Text style={styles.counter}>
            {(value || "").length}/{maxLength}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 16 },
  label: { fontSize: 13, fontWeight: "700", color: colors.textPrimary, marginBottom: 6 },
  input: {
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: colors.textPrimary,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  multiline: { minHeight: 90 },
  inputError: { borderColor: colors.danger },
  footer: { flexDirection: "row", justifyContent: "space-between", marginTop: 4 },
  error: { fontSize: 11.5, color: colors.danger, flex: 1 },
  counter: { fontSize: 11, color: colors.textMuted },
});
