import React, { useState, useMemo } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import ResultBanner from "./ResultBanner";
import PrimaryButton from "./PrimaryButton";
import { colors } from "../theme/colors";
import { classesNeededToReachTarget, maxClassesCanMiss } from "../utils/helpers";

/**
 * The "how many holidays can I afford / how many classes must I attend"
 * calculator — the app's answer to the attendance half of the problem
 * statement. Pure local form state; the math lives in helpers.js so it can
 * be explained and changed independently of this component.
 */
export default function AttendanceCalculatorCard({ defaultPresent, defaultTotal }) {
  const [present, setPresent] = useState(String(defaultPresent ?? ""));
  const [total, setTotal] = useState(String(defaultTotal ?? ""));
  const [target, setTarget] = useState("80");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const p = Number(present);
  const t = Number(total);
  const tgt = Number(target);

  const result = useMemo(() => {
    if (!submitted) return null;
    if (p > t) return null;
    if (p / t >= tgt / 100) {
      return { kind: "can-miss", value: maxClassesCanMiss(p, t, tgt) };
    }
    return { kind: "need-attend", value: classesNeededToReachTarget(p, t, tgt) };
  }, [submitted, p, t, tgt]);

  const handleCalculate = () => {
    if (present === "" || total === "" || target === "") {
      setError("Please fill in all three fields.");
      setSubmitted(false);
      return;
    }
    if (!Number.isFinite(p) || !Number.isFinite(t) || !Number.isFinite(tgt)) {
      setError("Please enter valid numbers only.");
      setSubmitted(false);
      return;
    }
    if (t <= 0) {
      setError("Total classes must be greater than 0.");
      setSubmitted(false);
      return;
    }
    if (p < 0 || p > t) {
      setError("Classes attended can't be negative or more than total classes.");
      setSubmitted(false);
      return;
    }
    if (tgt <= 0 || tgt > 100) {
      setError("Target attendance must be between 1 and 100.");
      setSubmitted(false);
      return;
    }
    setError("");
    setSubmitted(true);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.title}>Attendance Calculator</Text>
      <Text style={styles.subtitle}>
        Find out how many more classes you can miss — or must attend — to hit your target.
      </Text>

      <View style={styles.inputsRow}>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Attended</Text>
          <TextInput
            style={styles.input}
            value={present}
            onChangeText={(v) => { setPresent(v.replace(/[^0-9]/g, "")); setSubmitted(false); }}
            keyboardType="number-pad"
            placeholder="42"
            placeholderTextColor={colors.textMuted}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Total Held</Text>
          <TextInput
            style={styles.input}
            value={total}
            onChangeText={(v) => { setTotal(v.replace(/[^0-9]/g, "")); setSubmitted(false); }}
            keyboardType="number-pad"
            placeholder="50"
            placeholderTextColor={colors.textMuted}
          />
        </View>
        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Target %</Text>
          <TextInput
            style={styles.input}
            value={target}
            onChangeText={(v) => { setTarget(v.replace(/[^0-9]/g, "")); setSubmitted(false); }}
            keyboardType="number-pad"
            placeholder="80"
            placeholderTextColor={colors.textMuted}
          />
        </View>
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <PrimaryButton label="Calculate" onPress={handleCalculate} variant="outline" />

      {result && result.kind === "can-miss" && (
        <ResultBanner
          label={`You're already at or above ${tgt}%`}
          value={result.value === Infinity ? "Unlimited" : `${result.value} class${result.value === 1 ? "" : "es"}`}
          caption={
            result.value === 0
              ? "You can't afford to miss any more classes without dropping below target."
              : "More classes you can afford to miss while staying at or above target."
          }
          tone={result.value === 0 ? "warning" : "success"}
        />
      )}

      {result && result.kind === "need-attend" && (
        <ResultBanner
          label={`Currently below ${tgt}% target`}
          value={result.value === Infinity ? "Not reachable" : `${result.value} class${result.value === 1 ? "" : "es"}`}
          caption={
            result.value === Infinity
              ? "A target this high can't be reached just by attending more — it requires a higher base percentage."
              : "Consecutive classes you'd need to attend (missing none) to reach your target."
          }
          tone="danger"
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 22 },
  title: { fontSize: 15.5, fontWeight: "700", color: colors.textPrimary, marginBottom: 4 },
  subtitle: { fontSize: 12.5, color: colors.textSecondary, marginBottom: 14, lineHeight: 18 },
  inputsRow: { flexDirection: "row", marginBottom: 6 },
  inputGroup: { flex: 1, marginRight: 8 },
  inputLabel: { fontSize: 11, color: colors.textMuted, marginBottom: 4, fontWeight: "600" },
  input: {
    backgroundColor: colors.background,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 10,
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
    borderWidth: 1,
    borderColor: colors.border,
    textAlign: "center",
  },
  error: { fontSize: 11.5, color: colors.danger, marginBottom: 10 },
});
