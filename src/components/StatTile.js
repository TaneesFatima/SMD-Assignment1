import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

/** Small KPI tile — reused for GPA, attendance average, pending fee, etc. */
export default function StatTile({ label, value, tint = colors.infoBg, valueColor = colors.textPrimary }) {
  return (
    <View style={[styles.tile, { backgroundColor: tint }]}>
      <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tile: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 10,
    marginRight: 10,
    alignItems: "center",
  },
  value: { fontSize: 19, fontWeight: "800" },
  label: { fontSize: 11, color: colors.textSecondary, marginTop: 4, textAlign: "center" },
});
