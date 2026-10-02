import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

/**
 * Tappable tile on the Home screen (Attendance, Marks, Fee Challan, ...).
 * The Home screen builds a list of these from an array of objects
 * (data-driven UI) instead of hand-writing one block of JSX per module.
 */
export default function NavCard({ icon, title, subtitle, onPress, badgeCount = 0, tint }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={[styles.iconWrap, { backgroundColor: tint || colors.infoBg }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {badgeCount > 0 ? (
        <View style={styles.dot}>
          <Text style={styles.dotText}>{badgeCount}</Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47%",
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#0F2A4A",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  icon: { fontSize: 20 },
  title: { fontSize: 14.5, fontWeight: "700", color: colors.textPrimary },
  subtitle: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  dot: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: colors.danger,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  dotText: { color: colors.white, fontSize: 11, fontWeight: "700" },
});
