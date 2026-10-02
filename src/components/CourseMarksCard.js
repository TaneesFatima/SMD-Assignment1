import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Badge from "./Badge";
import { colors, gradeColor } from "../theme/colors";
import { totalMarks, percentOf } from "../utils/helpers";

/**
 * One assessment-type table (Assignment / Quiz / Sessional-I / ... / Final
 * Exam), styled after the FLEX "Student Marks" breakdown: a row per item
 * with Weightage/Obtained/Total/Average/Min/Max, built with .map() and
 * .reduce() over `group.items` — nothing hand-typed per row. An empty
 * `items` array is a real application state (that type hasn't been
 * uploaded yet), shown instead of a blank table.
 */
function AssessmentTable({ group }) {
  const totals = group.items.reduce(
    (acc, it) => ({
      weightage: acc.weightage + it.weightage,
      obtained: acc.obtained + it.obtained,
      total: acc.total + it.total,
    }),
    { weightage: 0, obtained: 0, total: 0 }
  );

  return (
    <View style={styles.table}>
      <Text style={styles.tableTitle}>{group.type}</Text>
      {group.items.length === 0 ? (
        <Text style={styles.notUploaded}>Not uploaded yet</Text>
      ) : (
        <>
          <View style={styles.tableHeaderRow}>
            <Text style={[styles.th, { flex: 0.6 }]}>#</Text>
            <Text style={styles.th}>Wt</Text>
            <Text style={styles.th}>Obt</Text>
            <Text style={styles.th}>Tot</Text>
            <Text style={styles.th}>Avg</Text>
            <Text style={styles.th}>Min</Text>
            <Text style={styles.th}>Max</Text>
          </View>
          {group.items.map((it, idx) => (
            <View key={idx} style={styles.tableRow}>
              <Text style={[styles.td, { flex: 0.6 }]}>{idx + 1}</Text>
              <Text style={styles.td}>{it.weightage}</Text>
              <Text style={styles.td}>{it.obtained}</Text>
              <Text style={styles.td}>{it.total}</Text>
              <Text style={styles.td}>{it.average}</Text>
              <Text style={styles.td}>{it.min}</Text>
              <Text style={styles.td}>{it.max}</Text>
            </View>
          ))}
          <View style={[styles.tableRow, styles.tableTotalRow]}>
            <Text style={[styles.td, styles.totalLabel, { flex: 0.6 }]}>Σ</Text>
            <Text style={[styles.td, styles.totalLabel]}>{totals.weightage.toFixed(2)}</Text>
            <Text style={[styles.td, styles.totalLabel]}>{totals.obtained}</Text>
            <Text style={[styles.td, styles.totalLabel]}>{totals.total}</Text>
            <Text style={styles.td}>—</Text>
            <Text style={styles.td}>—</Text>
            <Text style={styles.td}>—</Text>
          </View>
        </>
      )}
    </View>
  );
}

/** Reusable card for one course's marks breakdown, list-rendered from `courses`. */
export default function CourseMarksCard({ course }) {
  const [expanded, setExpanded] = useState(false);
  const { obtained, total } = totalMarks(course.assessments);
  const percent = percentOf(obtained, total);
  const isFinal = Boolean(course.finalGrade);

  return (
    <TouchableOpacity style={styles.card} onPress={() => setExpanded((p) => !p)} activeOpacity={0.9}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.code}>{course.code}</Text>
          <Text style={styles.title}>{course.title}</Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          {isFinal ? (
            <View style={[styles.gradeCircle, { borderColor: gradeColor(course.finalGrade) }]}>
              <Text style={[styles.gradeText, { color: gradeColor(course.finalGrade) }]}>
                {course.finalGrade}
              </Text>
            </View>
          ) : (
            <View style={[styles.gradeCircle, { borderColor: colors.border }]}>
              <Text style={[styles.gradeText, { color: colors.textMuted, fontSize: 10 }]}>—</Text>
            </View>
          )}
          <Badge label={isFinal ? "Final" : "Pending"} tone={isFinal ? "success" : "warning"} />
        </View>
      </View>

      <Text style={styles.summary}>
        {isFinal
          ? `${obtained} / ${total} marks (${percent}%)`
          : "Assessments in progress — final grade not yet uploaded"}
      </Text>

      {expanded && (
        <View style={styles.details}>
          {course.assessments.map((group) => (
            <AssessmentTable key={group.type} group={group} />
          ))}
        </View>
      )}

      <Text style={styles.hint}>{expanded ? "Tap to collapse" : "Tap to see breakdown"}</Text>
    </TouchableOpacity>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#0F2A4A",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  topRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  code: { fontSize: 12, color: colors.textMuted, fontWeight: "600" },
  title: { fontSize: 15.5, fontWeight: "700", color: colors.textPrimary, marginTop: 2, maxWidth: 190 },
  gradeCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  gradeText: { fontWeight: "800", fontSize: 14 },
  summary: { fontSize: 13, color: colors.textSecondary },
  details: { marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: colors.border },
  table: { marginBottom: 14 },
  tableTitle: {
    fontSize: 12.5,
    fontWeight: "700",
    color: colors.primary,
    backgroundColor: colors.infoBg,
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 6,
    marginBottom: 6,
    overflow: "hidden",
  },
  notUploaded: { fontSize: 11.5, color: colors.textMuted, fontStyle: "italic", paddingHorizontal: 4, paddingBottom: 4 },
  tableHeaderRow: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingBottom: 4,
    marginBottom: 2,
  },
  th: { flex: 1, fontSize: 10, fontWeight: "700", color: colors.textMuted, textAlign: "center" },
  tableRow: { flexDirection: "row", paddingVertical: 3 },
  td: { flex: 1, fontSize: 11, color: colors.textSecondary, textAlign: "center" },
  tableTotalRow: { borderTopWidth: 1, borderTopColor: colors.border, marginTop: 2, paddingTop: 4 },
  totalLabel: { fontWeight: "700", color: colors.textPrimary },
  hint: { fontSize: 11, color: colors.textMuted, marginTop: 8, textAlign: "right" },
});
