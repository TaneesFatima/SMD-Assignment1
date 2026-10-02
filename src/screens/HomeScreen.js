import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import Header from "../components/Header";
import NotificationBell from "../components/NotificationBell";
import NavCard from "../components/NavCard";
import StatTile from "../components/StatTile";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme/colors";
import {
  calcAttendancePercent,
  attendanceStatus,
  calcSemesterGPA,
} from "../utils/helpers";

/**
 * Home / personalized dashboard entry point. The module grid is built by
 * mapping over an array of module descriptors (data-driven UI) rather than
 * hand-written <NavCard> blocks — adding a module means adding one object
 * to the `modules` array below.
 */
export default function HomeScreen({
  student,
  courses,
  unreadCount,
  onNavigate,
  onOpenNotifications,
  onSimulateUpdate,
}) {
  const atRiskCount = courses.filter(
    (c) => attendanceStatus(calcAttendancePercent(c.attendance.present, c.attendance.total)) !== "good"
  ).length;
   const sgpa = calcSemesterGPA(courses);
  const pendingFeedbackCount = courses.filter((c) => c.feedbackStatus !== "submitted").length;

  const modules = [
    {
      key: "dashboard",
      icon: "📊",
      title: "Dashboard",
      subtitle: "Charts & insights",
      tint: colors.infoBg,
      badge: 0,
    },
    {
      key: "attendance",
      icon: "🗓️",
      title: "Attendance",
      subtitle: `${atRiskCount} course(s) at risk`,
      tint: colors.warningBg,
      badge: atRiskCount,
    },
    {
      key: "marks",
      icon: "📝",
      title: "Marks & Grades",
      subtitle: "View course-wise result",
      tint: colors.successBg,
      badge: 0,
    },
    {
      key: "calculator",
      icon: "🧮",
      title: "SGPA / CGPA",
      subtitle: "Calculate before FLEX updates",
      tint: colors.successBg,
      badge: 0,
    },
        {
      key: "feedback",
      icon: "📝",
      title: "Course Feedback",
      subtitle: pendingFeedbackCount > 0 ? `${pendingFeedbackCount} course(s) pending` : "All submitted",
      tint: colors.infoBg,
      badge: pendingFeedbackCount,
    },
    {
      key: "notifications",
      icon: "🔔",
      title: "Notifications",
      subtitle: unreadCount > 0 ? `${unreadCount} unread` : "All caught up",
      tint: colors.infoBg,
      badge: unreadCount,
    },
        {
      key: "fee",
      icon: "💳",
      title: "Fee Challan",
      subtitle: "View & pay your challan",
      tint: colors.dangerBg,
      badge: 0,
    },
    {
      key: "transcript",
      icon: "🎓",
      title: "Transcript",
      subtitle: "Semester-wise result",
      tint: colors.warningBg,
      badge: 0,
    },
  ];

  return (
    <View style={styles.screen}>
      <Header
        title={`Hi, ${student.name.split(" ")[0]} 👋`}
        subtitle={`${student.rollNo} · ${student.section}`}
        rightSlot={<NotificationBell count={unreadCount} onPress={onOpenNotifications} />}
      />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.statsRow}>
                 <StatTile label="Semester GPA" value={sgpa > 0 ? sgpa.toFixed(2) : "—"} tint={colors.infoBg} valueColor={colors.accent} />
          <StatTile label={`${student.section} · ${student.campus}`} value={student.rollNo} tint={colors.successBg} valueColor={colors.success} />
          <StatTile label="CGPA " value={student.previousCgpa.toFixed(2)} tint={colors.warningBg} valueColor={colors.warning} />
        </View>

        <Text style={styles.sectionLabel}>Quick Access</Text>
        <View style={styles.grid}>
          {modules.map((m) => (
            <NavCard
              key={m.key}
              icon={m.icon}
              title={m.title}
              subtitle={m.subtitle}
              tint={m.tint}
              badgeCount={m.badge}
              onPress={() =>
                m.key === "notifications" ? onOpenNotifications() : onNavigate(m.key)
              }
            />
          ))}
        </View>

        <View style={styles.demoBox}>
          <Text style={styles.demoTitle}>Live Demo Action</Text>
           <Text style={styles.demoText}>
            Each tap simulates a different backend event — quiz marks, sessional marks, a final
            grade, an attendance warning, a fee reminder — and opens straight to the right screen.
          </Text>
          <PrimaryButton label="Simulate New Update" onPress={onSimulateUpdate} variant="outline" />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { padding: 20, paddingBottom: 40 },
  statsRow: { flexDirection: "row", marginBottom: 22 },
  sectionLabel: { fontSize: 14, fontWeight: "700", color: colors.textPrimary, marginBottom: 12 },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  demoBox: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: "dashed",
  },
  demoTitle: { fontSize: 14, fontWeight: "700", color: colors.textPrimary, marginBottom: 6 },
  demoText: { fontSize: 12.5, color: colors.textSecondary, marginBottom: 12, lineHeight: 18 },
});
