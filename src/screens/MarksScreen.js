import React, { useState, useMemo } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import Header from "../components/Header";
import CourseMarksCard from "../components/CourseMarksCard";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme/colors";
import { totalMarks, percentOf, calcSemesterGPA } from "../utils/helpers";

const SORTS = [
  { key: "default", label: "Course Order" },
  { key: "highest", label: "Highest %" },
  { key: "lowest", label: "Lowest %" },
];

/** Marks & Grades screen — sorting is applied with .sort() over derived percentages. */
export default function MarksScreen({ courses, onBack }) {
  const [sortKey, setSortKey] = useState("default");

  const withPercent = useMemo(
    () =>
      courses.map((c) => {
        const { obtained, total } = totalMarks(c.assessments);
        return { ...c, percent: percentOf(obtained, total) };
      }),
    [courses]
  );

  const sorted = useMemo(() => {
    const list = [...withPercent];
    if (sortKey === "highest") list.sort((a, b) => b.percent - a.percent);
    if (sortKey === "lowest") list.sort((a, b) => a.percent - b.percent);
    return list;
  }, [withPercent, sortKey]);

  const gpa = calcSemesterGPA(courses);
  const finalizedCount = courses.filter((c) => c.finalGrade).length;

  return (
    <View style={styles.screen}>
      <Header
        title="Marks & Grades"
        subtitle={`Semester GPA: ${gpa > 0 ? gpa.toFixed(2) : "Pending results"}`}
        onBack={onBack}
      />

      <View style={styles.summaryBar}>
        <Text style={styles.summaryText}>
          {finalizedCount} of {courses.length} courses finalized
        </Text>
        <View style={styles.sortRow}>
          {SORTS.map((s) => {
            const active = sortKey === s.key;
            return (
              <TouchableOpacity
                key={s.key}
                style={[styles.sortChip, active && styles.sortChipActive]}
                onPress={() => setSortKey(s.key)}
              >
                <Text style={[styles.sortText, active && styles.sortTextActive]}>{s.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <CourseMarksCard course={item} />}
        ListEmptyComponent={
          <EmptyState icon="📄" title="No marks yet" message="Your marks will appear here once assessments are graded." />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  summaryBar: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 4 },
  summaryText: { fontSize: 12.5, color: colors.textSecondary, marginBottom: 10 },
  sortRow: { flexDirection: "row" },
  sortChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.card,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sortChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  sortText: { fontSize: 12, color: colors.textSecondary, fontWeight: "600" },
  sortTextActive: { color: colors.white },
  list: { paddingHorizontal: 20, paddingTop: 10, paddingBottom: 20 },
});
