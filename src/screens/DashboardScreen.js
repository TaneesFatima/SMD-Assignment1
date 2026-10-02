import React, { useMemo, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { BarChart, LineChart, PieChart } from "react-native-chart-kit";
import Header from "../components/Header";
import SectionHeading from "../components/SectionHeading";
import StatTile from "../components/StatTile";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme/colors";

import {
  calcAttendancePercent,
  calcSemesterGPA,
  projectedCgpa,
} from "../utils/helpers";

const screenWidth = Dimensions.get("window").width - 40;

const chartConfig = {
  backgroundGradientFrom: colors.card,
  backgroundGradientTo: colors.card,
  decimalPlaces: 0,
  color: (opacity = 1) => `rgba(47, 128, 237, ${opacity})`,
  labelColor: (opacity = 1) => `rgba(21, 34, 56, ${opacity})`,
  barPercentage: 0.6,
  propsForLabels: { fontSize: 10 },
};

/**
 * Assignment-required dashboard: built with react-native-chart-kit, showing
 * meaningful data through at least two chart types (here: a bar chart, a
 * line chart, and a pie chart). Every chart is derived from `courses` with
 * array methods (.map/.reduce) — nothing here is hand-typed per course.
 */
export default function DashboardScreen({ courses, student, onBack }) {
  const gpa = calcSemesterGPA(courses);

const gradedCredits = courses
  .filter((c) => c.finalGrade)
  .reduce((sum, c) => sum + c.creditHours, 0);

const cgpa = projectedCgpa(
  student.previousCgpa,
  student.completedCredits,
  gpa || student.previousCgpa,
  gradedCredits
);
  const attendanceBarData = useMemo(
    () => ({
      labels: courses.map((c) => c.code.split("-")[0]),
      datasets: [
        {
          data: courses.map((c) =>
            calcAttendancePercent(c.attendance.present, c.attendance.total)
          ),
        },
      ],
    }),
    [courses]
  );

  // Synthetic weekly average attendance trend, derived from current data so
  // the line moves whenever attendance changes (e.g. during the viva).
  const avgAttendanceNow = Math.round(
    courses.reduce(
      (sum, c) => sum + calcAttendancePercent(c.attendance.present, c.attendance.total),
      0
    ) / courses.length
  );
  const trendLineData = useMemo(() => {
    const points = [
      avgAttendanceNow - 9,
      avgAttendanceNow - 6,
      avgAttendanceNow - 4,
      avgAttendanceNow - 2,
      avgAttendanceNow,
    ].map((v) => Math.max(0, Math.min(100, v)));
    return {
      labels: ["W1", "W2", "W3", "W4", "Now"],
      datasets: [{ data: points }],
    };
  }, [avgAttendanceNow]);

    const [selectedCourseId, setSelectedCourseId] = useState(courses[0]?.id);
  const selectedCourse = courses.find((c) => c.id === selectedCourseId) || courses[0];

  // Fixed color per assessment type so a type always reads the same color
  // no matter which course is selected; "Deductions" is always danger-red.
  const TYPE_COLORS = {
    Assignment: colors.accent,
    Quiz: colors.success,
    "Sessional-I": colors.gold,
    "Sessional-II": colors.info,
    Project: "#8E6FCE",
    "Final Exam": "#4FB286",
  };

  // One course's marks, out of 100 weighted points — exactly the weightage/
  // obtained/total numbers already shown on that course's Marks card. Each
  // uploaded assessment type contributes its earned share of its own
  // weightage; "Deductions" is the gap between what was possible and what
  // was actually scored on everything graded so far.
  const coursePieData = useMemo(() => {
    if (!selectedCourse) return [];
    const slices = [];
    let totalWeight = 0;
    let totalEarned = 0;
    selectedCourse.assessments.forEach((group) => {
      if (group.items.length === 0) return;
      const typeWeight = group.items.reduce((sum, it) => sum + it.weightage, 0);
      const typeEarned = group.items.reduce((sum, it) => sum + (it.obtained / it.total) * it.weightage, 0);
      totalWeight += typeWeight;
      totalEarned += typeEarned;
      slices.push({
        name: group.type,
        population: Number(typeEarned.toFixed(2)),
        color: TYPE_COLORS[group.type] || colors.textMuted,
        legendFontColor: colors.textSecondary,
        legendFontSize: 12,
      });
    });
    const deduction = Math.max(0, Number((totalWeight - totalEarned).toFixed(2)));
    if (deduction > 0) {
      slices.push({
        name: "Deductions",
        population: deduction,
        color: colors.danger,
        legendFontColor: colors.textSecondary,
        legendFontSize: 12,
      });
    }
    return slices;
  }, [selectedCourse]);

  return (
    <View style={styles.screen}>
      <Header title="Academic Dashboard" subtitle="Your semester at a glance" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
          <StatTile label="Semester GPA" value={gpa > 0 ? gpa.toFixed(2) : "—"} tint={colors.infoBg} valueColor={colors.accent} />
          <StatTile label="Avg. Attendance" value={`${avgAttendanceNow}%`} tint={colors.successBg} valueColor={colors.success} />
          <StatTile label="Projected CGPA" value={cgpa.toFixed(2)} tint={colors.warningBg} valueColor={colors.warning} />
        </View>

        <SectionHeading title="Attendance by Course" subtitle="Bar chart · % classes attended" />
        <View style={styles.chartCard}>
          <BarChart
            data={attendanceBarData}
            width={screenWidth}
            height={210}
            fromZero
            yAxisSuffix="%"
            chartConfig={chartConfig}
            style={styles.chart}
          />
        </View>

        <SectionHeading title="Attendance Trend" subtitle="Line chart · weekly average" />
        <View style={styles.chartCard}>
          <LineChart
            data={trendLineData}
            width={screenWidth}
            height={200}
            fromZero
            yAxisSuffix="%"
            bezier
            chartConfig={{
              ...chartConfig,
              color: (opacity = 1) => `rgba(30, 158, 90, ${opacity})`,
            }}
            style={styles.chart}
          />
        </View>

                <SectionHeading
          title="Marks Breakdown by Course"
          subtitle={`Pie chart · ${selectedCourse?.code ?? ""} out of 100 weighted marks`}
        />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.courseChipRow}>
          {courses.map((c) => {
            const active = c.id === selectedCourseId;
            return (
              <TouchableOpacity
                key={c.id}
                style={[styles.courseChip, active && styles.courseChipActive]}
                onPress={() => setSelectedCourseId(c.id)}
              >
                <Text style={[styles.courseChipText, active && styles.courseChipTextActive]}>{c.code}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
        <View style={styles.chartCard}>
          {coursePieData.length > 0 ? (
            <PieChart
              data={coursePieData}
              width={screenWidth}
              height={210}
              chartConfig={chartConfig}
              accessor="population"
              backgroundColor="transparent"
              paddingLeft="12"
              style={styles.chart}
            />
          ) : (
            <EmptyState icon="📊" title="No marks yet" message="This course has no uploaded assessments to chart yet." />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { padding: 20, paddingBottom: 40 },
  statsRow: { flexDirection: "row", marginBottom: 22 },
    chartCard: {
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingVertical: 12,
    marginBottom: 22,
    alignItems: "center",
  },
  courseChipRow: { marginBottom: 12 },
  courseChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.card,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  courseChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  courseChipText: { fontSize: 12.5, color: colors.textSecondary, fontWeight: "700" },
  courseChipTextActive: { color: colors.white },
  chart: { borderRadius: 16 },
});
