import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import Header from "../components/Header";
import { colors, gradeColor } from "../theme/colors";

function TranscriptRow({ course }) {
  const isPending = course.grade === "-";
  return (
    <View style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.code}>{course.code}</Text>
        <Text style={styles.name}>{course.name}</Text>
      </View>
      <Text style={styles.cell}>{course.creditHours}</Text>
      <Text
        style={[
          styles.cell,
          styles.gradeCell,
          { color: isPending ? colors.textMuted : gradeColor(course.grade) },
        ]}
      >
        {course.grade}
      </Text>
      <Text style={styles.cell}>{isPending ? "-" : course.points.toFixed(2)}</Text>
    </View>
  );
}

export default function TranscriptScreen({ transcript, onBack }) {
  const latest = transcript[transcript.length - 1];

  return (
    <View style={styles.screen}>
      <Header
        title="Transcript"
        subtitle={latest ? `Current CGPA: ${latest.cgpa.toFixed(2)}` : undefined}
        onBack={onBack}
      />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {transcript.map((sem) => (
          <View key={sem.semester} style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.semesterTitle}>{sem.semester}</Text>
              <Text style={styles.semesterStats}>
                Cr. Att: {sem.creditsAttempted}  ·  Cr. Ernd: {sem.creditsEarned}
              </Text>
              <Text style={styles.semesterStats}>
                CGPA: {sem.cgpa.toFixed(2)}  ·  SGPA: {sem.sgpa.toFixed(2)}
              </Text>
            </View>

            <View style={styles.columnHeader}>
              <Text style={[styles.columnHeaderText, { flex: 1 }]}>Course</Text>
              <Text style={styles.columnHeaderText}>Cr</Text>
              <Text style={[styles.columnHeaderText, styles.gradeCell]}>Grade</Text>
              <Text style={styles.columnHeaderText}>Pts</Text>
            </View>

            {sem.courses.map((course) => (
              <TranscriptRow key={course.code} course={course} />
            ))}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { padding: 20, paddingBottom: 40 },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 16, marginBottom: 18 },
  cardHeader: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  semesterTitle: { fontSize: 16, fontWeight: "700", color: colors.textPrimary, marginBottom: 4 },
  semesterStats: { fontSize: 12, color: colors.textSecondary },
  columnHeader: { flexDirection: "row", marginBottom: 6 },
  columnHeaderText: { width: 44, fontSize: 10.5, color: colors.textMuted, fontWeight: "700" },
  gradeCell: { textAlign: "center" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: colors.background,
  },
  code: { fontSize: 11, color: colors.textMuted, fontWeight: "600" },
  name: { fontSize: 13, color: colors.textPrimary, fontWeight: "600", marginTop: 1 },
  cell: { width: 44, fontSize: 12.5, color: colors.textSecondary, textAlign: "center" },
});
