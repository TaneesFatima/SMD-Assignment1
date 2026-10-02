import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import ProgressBar from "./ProgressBar";
import Badge from "./Badge";
import { colors, attendanceColor } from "../theme/colors";
import {
  calcAttendancePercent,
  attendanceStatus,
  ATTENDANCE_WARNING_THRESHOLD,
} from "../utils/helpers";

const STATUS_LABEL = { good: "On Track", warning: "At Risk", critical: "Critical" };
const STATUS_TONE = { good: "success", warning: "warning", critical: "danger" };

/**
 * Reusable card for one course's attendance. Owns a tiny bit of local state
 * (`expanded`) purely for its own expand/collapse UI — a good example of
 * state that belongs on the component itself rather than being lifted up.
 */
export default function CourseAttendanceCard({ course }) {
  const [expanded, setExpanded] = useState(false);
  const percent = calcAttendancePercent(course.attendance.present, course.attendance.total);
  const status = attendanceStatus(percent);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => setExpanded((prev) => !prev)}
      activeOpacity={0.9}
    >
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.code}>{course.code}</Text>
          <Text style={styles.title}>{course.title}</Text>
        </View>
        <Badge label={STATUS_LABEL[status]} tone={STATUS_TONE[status]} />
      </View>

      <View style={styles.progressRow}>
        <ProgressBar percent={percent} color={attendanceColor(percent)} />
        <Text style={[styles.percentText, { color: attendanceColor(percent) }]}>
          {percent}%
        </Text>
      </View>

      {expanded && (
        <View style={styles.details}>
          <Text style={styles.detailLine}>
            Classes attended: {course.attendance.present} / {course.attendance.total}
          </Text>
          <Text style={styles.detailLine}>
            Classes needed to stay above {ATTENDANCE_WARNING_THRESHOLD}%:{" "}
            {percent >= ATTENDANCE_WARNING_THRESHOLD
              ? "Requirement met ✅"
              : `${Math.max(
                  0,
                  Math.ceil(
                    (ATTENDANCE_WARNING_THRESHOLD * course.attendance.total) / 100 -
                      course.attendance.present
                  )
                )} more consecutive classes`}
          </Text>
        </View>
      )}

      <Text style={styles.hint}>{expanded ? "Tap to collapse" : "Tap for breakdown"}</Text>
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
  topRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 12 },
  code: { fontSize: 12, color: colors.textMuted, fontWeight: "600" },
  title: { fontSize: 15.5, fontWeight: "700", color: colors.textPrimary, marginTop: 2 },
  progressRow: { flexDirection: "row", alignItems: "center" },
  percentText: { marginLeft: 10, fontWeight: "700", fontSize: 13, width: 40 },
  details: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  detailLine: { fontSize: 12.5, color: colors.textSecondary, marginBottom: 4 },
  hint: { fontSize: 11, color: colors.textMuted, marginTop: 8, textAlign: "right" },
});
