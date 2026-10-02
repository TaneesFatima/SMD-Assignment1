import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { colors } from "../theme/colors";
import { timeAgo } from "../utils/helpers";

const TYPE_ICON = { grade: "🎓", fee: "💳", feedback: "📝", attendance: "⚠️", marks: "📊" };
const TYPE_TINT = {
  grade: colors.successBg,
  fee: colors.infoBg,
  feedback: colors.warningBg,
  attendance: colors.dangerBg,
  marks: colors.infoBg,
};

/** One row in the Notifications list. Tapping marks it read (event -> state update in parent). */
export default function NotificationItem({ notification, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.row, !notification.read && styles.unreadRow]}
      onPress={() => onPress(notification.id)}
      activeOpacity={0.85}
    >
      <View style={[styles.iconWrap, { backgroundColor: TYPE_TINT[notification.type] }]}>
        <Text style={styles.icon}>{TYPE_ICON[notification.type] || "🔔"}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{notification.title}</Text>
          {!notification.read && <View style={styles.dot} />}
        </View>
        <Text style={styles.message}>{notification.message}</Text>
        <Text style={styles.time}>{timeAgo(notification.timestamp)}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  unreadRow: { borderLeftWidth: 3, borderLeftColor: colors.accent },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: { fontSize: 18 },
  titleRow: { flexDirection: "row", alignItems: "center" },
  title: { fontSize: 14, fontWeight: "700", color: colors.textPrimary },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.accent,
    marginLeft: 6,
  },
  message: { fontSize: 12.5, color: colors.textSecondary, marginTop: 3, lineHeight: 18 },
  time: { fontSize: 11, color: colors.textMuted, marginTop: 6 },
});
