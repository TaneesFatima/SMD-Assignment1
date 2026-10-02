import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, TextInput, StyleSheet } from "react-native";
import Header from "../components/Header";
import SectionHeading from "../components/SectionHeading";
import CourseGradeRow from "../components/CourseGradeRow";
import PrimaryButton from "../components/PrimaryButton";
import ResultBanner from "../components/ResultBanner";
import { colors } from "../theme/colors";
import {
  generateId,
  calcSgpaFromRows,
  projectedCgpa,
  requiredSgpaForTargetCgpa,
  totalMarks,
  percentOf,
  percentToGrade,
} from "../utils/helpers";

/**
 * SGPA / CGPA Calculator — the second half of the problem statement
 * ("I want a calculator I can use to manually check what my SGPA/CGPA will
 * be before the portal updates it"). Three connected sections, all driven
 * by the same editable `rows` list: SGPA builder -> CGPA projector -> the
 * "what SGPA do I need" solver.
 */
export default function GpaCalculatorScreen({ courses, onBack }) {
  const [rows, setRows] = useState(() =>
    courses.map((c) => {
      const { obtained, total } = totalMarks(c.assessments);
      return {
        id: c.id,
        name: c.title,
        creditHours: String(c.creditHours),
        grade: c.finalGrade || percentToGrade(percentOf(obtained, total)),
      };
    })
  );

  const [prevCgpa, setPrevCgpa] = useState("3.21");
  const [prevCredits, setPrevCredits] = useState("78");
  const [targetCgpa, setTargetCgpa] = useState("");

  const updateRow = (id, nextRow) =>
    setRows((prev) => prev.map((r) => (r.id === id ? nextRow : r)));

  const removeRow = (id) => setRows((prev) => prev.filter((r) => r.id !== id));

  const addRow = () =>
    setRows((prev) => [
      ...prev,
      { id: generateId("row"), name: "", creditHours: "3", grade: "A" },
    ]);

  const numericRows = useMemo(
    () => rows.map((r) => ({ ...r, creditHours: Number(r.creditHours) || 0 })),
    [rows]
  );
  const sgpa = useMemo(() => calcSgpaFromRows(numericRows), [numericRows]);
  const currentCredits = useMemo(
    () => numericRows.filter((r) => r.creditHours > 0 && r.grade).reduce((s, r) => s + r.creditHours, 0),
    [numericRows]
  );

  const prevCgpaNum = Number(prevCgpa);
  const prevCreditsNum = Number(prevCredits);
  const cgpaInputsValid =
    prevCgpa !== "" &&
    prevCredits !== "" &&
    Number.isFinite(prevCgpaNum) &&
    Number.isFinite(prevCreditsNum) &&
    prevCgpaNum >= 0 &&
    prevCgpaNum <= 4 &&
    prevCreditsNum >= 0;

  const projected =
    cgpaInputsValid && currentCredits > 0
      ? projectedCgpa(prevCgpaNum, prevCreditsNum, sgpa, currentCredits)
      : null;

  const targetNum = Number(targetCgpa);
  const targetValid = targetCgpa !== "" && Number.isFinite(targetNum) && targetNum >= 0 && targetNum <= 4;
  const required =
    cgpaInputsValid && targetValid && currentCredits > 0
      ? requiredSgpaForTargetCgpa(prevCgpaNum, prevCreditsNum, targetNum, currentCredits)
      : null;

  return (
    <View style={styles.screen}>
      <Header title="SGPA / CGPA Calculator" subtitle="Know your numbers before FLEX updates them" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <SectionHeading
          title="This Semester's Courses"
          subtitle="Pre-filled from your enrolled courses — edit freely"
        />
        {rows.map((row) => (
          <CourseGradeRow
            key={row.id}
            row={row}
            onChange={(next) => updateRow(row.id, next)}
            onRemove={() => removeRow(row.id)}
          />
        ))}
        <PrimaryButton label="+ Add Course" onPress={addRow} variant="outline" />

        <ResultBanner
          label="Projected SGPA"
          value={currentCredits > 0 ? sgpa.toFixed(2) : "—"}
          caption={
            currentCredits > 0
              ? `Based on ${currentCredits} credit hour(s) across ${rows.filter((r) => Number(r.creditHours) > 0).length} course(s).`
              : "Add at least one course with credit hours to calculate."
          }
          tone="info"
        />

        <SectionHeading title="CGPA Projection" subtitle="Combine with your prior academic record" />
        <View style={styles.cgpaCard}>
          <View style={styles.inputsRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Previous CGPA</Text>
              <TextInput
                style={styles.input}
                value={prevCgpa}
                onChangeText={(v) => setPrevCgpa(v.replace(/[^0-9.]/g, ""))}
                keyboardType="decimal-pad"
                placeholder="3.21"
                placeholderTextColor={colors.textMuted}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Completed Credits</Text>
              <TextInput
                style={styles.input}
                value={prevCredits}
                onChangeText={(v) => setPrevCredits(v.replace(/[^0-9]/g, ""))}
                keyboardType="number-pad"
                placeholder="78"
                placeholderTextColor={colors.textMuted}
              />
            </View>
          </View>
          {!cgpaInputsValid && (prevCgpa !== "" || prevCredits !== "") ? (
            <Text style={styles.error}>Previous CGPA must be between 0.00 and 4.00, and credits can't be negative.</Text>
          ) : null}

          {projected !== null ? (
            <ResultBanner
              label="Your Projected CGPA"
              value={projected.toFixed(2)}
              caption={`(${prevCgpaNum.toFixed(2)} × ${prevCreditsNum} cr + ${sgpa.toFixed(2)} × ${currentCredits} cr) ÷ ${prevCreditsNum + currentCredits} cr`}
              tone={projected >= prevCgpaNum ? "success" : "warning"}
            />
          ) : null}
        </View>

        <SectionHeading title="Target CGPA Solver" subtitle="What SGPA do you need this semester?" />
        <View style={styles.cgpaCard}>
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Target CGPA</Text>
            <TextInput
              style={styles.input}
              value={targetCgpa}
              onChangeText={(v) => setTargetCgpa(v.replace(/[^0-9.]/g, ""))}
              keyboardType="decimal-pad"
              placeholder="e.g. 3.50"
              placeholderTextColor={colors.textMuted}
            />
          </View>
          {targetCgpa !== "" && !targetValid ? (
            <Text style={styles.error}>Target CGPA must be between 0.00 and 4.00.</Text>
          ) : null}

          {required !== null ? (
            <ResultBanner
              label={`To reach a ${targetNum.toFixed(2)} CGPA`}
              value={required > 4 ? "Not possible" : required < 0 ? "Already guaranteed" : required.toFixed(2)}
              caption={
                required > 4
                  ? "Even a perfect 4.00 SGPA this semester wouldn't reach that target — it would take more than one semester."
                  : required < 0
                  ? "Your target is already below what your previous record guarantees, even with a 0.00 this semester."
                  : "Required SGPA this semester, given your current course list's credit hours."
              }
              tone={required > 4 ? "danger" : required < 0 ? "success" : "info"}
            />
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { padding: 20, paddingBottom: 40 },
  cgpaCard: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 22 },
  inputsRow: { flexDirection: "row" },
  inputGroup: { flex: 1, marginRight: 8, marginBottom: 6 },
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
  },
  error: { fontSize: 11.5, color: colors.danger, marginBottom: 10 },
});
