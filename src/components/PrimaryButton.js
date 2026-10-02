import React from "react";
import { TouchableOpacity, Text, StyleSheet, View } from "react-native";
import { colors } from "../theme/colors";

/**
 * One button component reused across the app (submit feedback, pay challan,
 * simulate update, retry). `variant` and `disabled` drive its appearance
 * conditionally instead of needing separate button components per screen.
 */
export default function PrimaryButton({ label, onPress, variant = "primary", disabled = false }) {
  const isOutline = variant === "outline";
  const isDanger = variant === "danger";
  return (
    <TouchableOpacity
      onPress={disabled ? undefined : onPress}
      activeOpacity={0.85}
      style={[
        styles.base,
        isOutline && styles.outline,
        isDanger && !isOutline && styles.danger,
        disabled && styles.disabled,
      ]}
    >
      <View>
        <Text
          style={[
            styles.label,
            isOutline && styles.outlineLabel,
            disabled && styles.disabledLabel,
          ]}
        >
          {label}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: colors.accent,
    paddingVertical: 13,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.accent,
  },
  danger: { backgroundColor: colors.danger },
  disabled: { backgroundColor: colors.border },
  label: { color: colors.white, fontSize: 15, fontWeight: "700" },
  outlineLabel: { color: colors.accent },
  disabledLabel: { color: colors.textMuted },
});
