import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import { colors } from "../theme/colors";

/**
 * Shared top bar for every screen. No side/bottom nav bars are used anywhere
 * in this app (per assignment constraint) — moving between screens is done
 * by swapping which screen App.js renders, and this header's back button (a
 * prop-driven, conditionally-rendered element) is the only way "back" exists.
 */
export default function Header({ title, subtitle, onBack, rightSlot }) {
  return (
    <View style={styles.wrapper}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.row}>
        <View style={styles.left}>
          {onBack ? (
            <TouchableOpacity
              onPress={onBack}
              style={styles.backBtn}
              accessibilityLabel="Go back"
            >
              <Text style={styles.backText}>‹</Text>
            </TouchableOpacity>
          ) : null}
          <View>
            <Text style={styles.title}>{title}</Text>
            {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
          </View>
        </View>
        {rightSlot ? <View style={styles.right}>{rightSlot}</View> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.primary,
    paddingTop: 54,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  left: { flexDirection: "row", alignItems: "center", flex: 1 },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  backText: { color: colors.white, fontSize: 22, marginTop: -2 },
  title: { color: colors.white, fontSize: 20, fontWeight: "700" },
  subtitle: { color: "rgba(255,255,255,0.75)", fontSize: 13, marginTop: 2 },
  right: { flexDirection: "row", alignItems: "center" },
});
