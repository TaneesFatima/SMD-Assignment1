import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

const TONES = {
  success: { bg: colors.successBg, fg: colors.success },
  warning: { bg: colors.warningBg, fg: colors.warning },
  danger: { bg: colors.dangerBg, fg: colors.danger },
  info: { bg: colors.infoBg, fg: colors.accent },
};

/**
 * Highlighted result box for calculator outputs. Rendered conditionally by
 * the screens that use it, with `tone` chosen from the computed value so
 * the same component reads as a warning, success, or neutral info banner.
 */
export default function ResultBanner({ label, value, caption, tone = "info" }) {
  const t = TONES[tone] || TONES.info;
  return (
    <View style={[styles.wrap, { backgroundColor: t.bg }]}>
      <Text style={[styles.label, { color: t.fg }]}>{label}</Text>
      <Text style={[styles.value, { color: t.fg }]}>{value}</Text>
      {caption ? <Text style={styles.caption}>{caption}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { borderRadius: 14, padding: 16, marginTop: 4 },
  label: { fontSize: 12.5, fontWeight: "700", marginBottom: 4 },
  value: { fontSize: 24, fontWeight: "800" },
  caption: { fontSize: 12, color: colors.textSecondary, marginTop: 6, lineHeight: 17 },
});
