import React from "react";
import { TouchableOpacity, Text, View, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

/**
 * Bell icon with an unread-count badge. The count is a prop derived from
 * notification state in App.js — a small, concrete example of conditional
 * rendering (the badge only renders when count > 0).
 */
export default function NotificationBell({ count = 0, onPress }) {
  return (
    <TouchableOpacity style={styles.bell} onPress={onPress} accessibilityLabel="Notifications">
      <Text style={styles.icon}>🔔</Text>
      {count > 0 ? (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{count > 9 ? "9+" : count}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  bell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },
  icon: { fontSize: 18 },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    backgroundColor: colors.danger,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 3,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  badgeText: { color: colors.white, fontSize: 10, fontWeight: "700" },
});
