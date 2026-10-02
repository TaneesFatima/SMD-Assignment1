import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

/**
 * Shown whenever a list has nothing to display (requirement H — application
 * states). Reused by Notifications, Attendance filter, Marks filter, etc.
 */
export default function EmptyState({ icon = "📭", title = "Nothing here yet", message }) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: 48, paddingHorizontal: 30 },
  icon: { fontSize: 40, marginBottom: 12 },
  title: { fontSize: 16, fontWeight: "700", color: colors.textPrimary, marginBottom: 6 },
  message: { fontSize: 13, color: colors.textSecondary, textAlign: "center", lineHeight: 19 },
});
