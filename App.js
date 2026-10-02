import React, { useState } from "react";
import { StyleSheet, View, SafeAreaView } from "react-native";

import HomeScreen from "./src/screens/HomeScreen";
import DashboardScreen from "./src/screens/DashboardScreen";
import AttendanceScreen from "./src/screens/AttendanceScreen";
import MarksScreen from "./src/screens/MarksScreen";
import GpaCalculatorScreen from "./src/screens/GpaCalculatorScreen";
import NotificationsScreen from "./src/screens/NotificationsScreen";
import FeeChallanScreen from "./src/screens/FeeChallanScreen";
import TranscriptScreen from "./src/screens/TranscriptScreen";
import FeedbackScreen from "./src/screens/FeedbackScreen";


import {
  student,
  initialCourses,
  initialNotifications,
  initialFeeChallans,
  transcript,
} from "./src/data/mockData";

import {
  generateId,
  totalMarks,
  percentOf,
  percentToGrade,
  calcSemesterGPA,
  calcAttendancePercent,
  attendanceStatus,
  gradeToGpa,
  projectedCgpa,
} from "./src/utils/helpers";

import { colors } from "./src/theme/colors";

/**
 * App.js is the single source of truth for all application state (courses
 * and notifications) and for which screen is currently showing. There is no
 * navigation library here on purpose (per assignment rules) — `currentView`
 * is just a string in state, and the JSX below renders one screen at a time
 * based on it. This keeps "view switching" explicit and easy to reason about
 * (and easy to change live, e.g. during the viva).
 *
 * The app's single problem statement: students have no proactive way to
 * know when their academic data changes (marks/attendance/grade/fee/
 * feedback updates), and even once it does change, they have to manually
 * work out what it means for their attendance safety margin and their
 * SGPA/CGPA. Notifications solves the first half; the Attendance and
 * SGPA/CGPA calculators solve the second half.
 */
export default function App() {
  const [currentView, setCurrentView] = useState("home");
  const [courses, setCourses] = useState(initialCourses);
  const [notifications, setNotifications] = useState(initialNotifications);
  const [feeChallans, setFeeChallans] = useState(initialFeeChallans);
    const [demoStep, setDemoStep] = useState(0);
    
  const unreadCount = notifications.filter((n) => !n.read).length;

  const goHome = () => setCurrentView("home");

  const pushNotification = (type, title, message, targetView) => {
    setNotifications((prev) => [
      { id: generateId("notif"), type, title, message, timestamp: new Date().toISOString(), read: false, targetView },
      ...prev,
    ]);
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const openNotification = (id) => {
    const notification = notifications.find((n) => n.id === id);
    markNotificationRead(id);
    if (notification && notification.targetView) {
      setCurrentView(notification.targetView);
    }
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };
  
    const payFeeChallan = (id) => {
    setFeeChallans((prev) => prev.map((c) => (c.id === id ? { ...c, status: "paid" } : c)));
  };

  // Demonstrates requirement 6 (dynamic/data-driven behavior): picks the
  // first course without a final grade, computes its grade from existing
  // marks data, and updates state — the Marks screen, Dashboard, and bell
  // all re-render immediately because they read from this same state.
    // "Simulate New Update" cycles through 5 different kinds of backend
  // events on each tap (quiz marks, sessional marks, a final grade, an
  // attendance warning, a fee reminder) using `demoStep % 5` — a live demo
  // of the full notification → screen flow, not just one notification type.
  // Every branch reuses the same pushNotification/targetView mechanism;
  // only the grade and attendance branches also update real course state.
  const simulateUpdate = () => {
    const step = demoStep % 5;
    setDemoStep((d) => d + 1);

    if (step === 0) {
      const course = courses[1]; // CS-3105
      pushNotification(
        "marks",
        "Quiz Marks Uploaded",
        `Quiz 2 marks for ${course.title} (${course.code}) have been uploaded.`,
        "marks"
      );
        } else if (step === 1) {
      const course = courses[0]; // SE-3213
      const sessionalItem = { weightage: 15, obtained: 22, total: 25, average: 19.1, min: 11, max: 25 };
      setCourses((prev) =>
        prev.map((c) =>
          c.id === course.id
            ? {
                ...c,
                assessments: c.assessments.map((group) =>
                  group.type === "Sessional-II" ? { ...group, items: [sessionalItem] } : group
                ),
              }
            : c
        )
      );
      pushNotification(
        "marks",
        "Sessional-II Marks Uploaded",
        `Sessional-II marks for ${course.title} (${course.code}) have been uploaded.`,
        "marks"
      );
            } else if (step === 2) {
      const target = courses.find((c) => !c.finalGrade);
      if (!target) {
        pushNotification("grade", "All Grades Uploaded", "Every enrolled course already has a final grade posted.", "transcript");
      } else {
        const { obtained, total } = totalMarks(target.assessments);
        const percent = percentOf(obtained, total);
        const grade = percentToGrade(percent);
        // Posting the final grade also "uploads" the Final Exam marks that
        // produced it, at the same percent, so Marks shows the grade AND
        // the final marks together — never one without the other.
        const examObtained = Math.min(50, Math.max(0, Math.round((percent / 100) * 50)));
        const examItem = {
          weightage: 30,
          obtained: examObtained,
          total: 50,
          average: Math.max(0, examObtained - 4),
          min: Math.max(0, examObtained - 15),
          max: Math.min(50, examObtained + 6),
        };
        setCourses((prev) =>
          prev.map((c) =>
            c.id === target.id
              ? {
                  ...c,
                  finalGrade: grade,
                  assessments: c.assessments.map((group) =>
                    group.type === "Final Exam" ? { ...group, items: [examItem] } : group
                  ),
                }
              : c
          )
        );
        pushNotification(
          "grade",
          "Grade Uploaded",
          `Your final grade for ${target.title} (${target.code}) has been posted: ${grade}.`,
          "transcript"
        );
      }
    } else if (step === 3) {
      const atRisk = courses.find(
        (c) => attendanceStatus(calcAttendancePercent(c.attendance.present, c.attendance.total)) !== "good"
      ) || courses[3];
      const pct = calcAttendancePercent(atRisk.attendance.present, atRisk.attendance.total);
      pushNotification(
        "attendance",
        "Low Attendance Warning",
        `Your attendance in ${atRisk.title} (${atRisk.code}) has dropped to ${pct}%.`,
        "attendance"
      );
    } else {
      pushNotification(
        "fee",
        "Fee Challan Reminder",
        "Your Fall 2026 fee challan is still unpaid. Pay before the due date to avoid a late fee.",
        "fee"
      );
    }
  };
  
    // The Transcript's current semester is NOT static sample data like the
  // earlier ones — it's derived from the same `courses` state as the Marks
  // and Dashboard screens. A course shows "-" until `finalGrade` is set (by
  // simulateUpdate's grade branch above), so posting a grade updates the
  // transcript immediately, with every other course still pending.
  const currentSemesterGradedCredits = courses
    .filter((c) => c.finalGrade)
    .reduce((sum, c) => sum + c.creditHours, 0);
  const currentSemesterSgpa = calcSemesterGPA(courses);
  const currentSemesterEntry = {
    semester: "Fall 2026 (In Progress)",
    creditsAttempted: courses.reduce((sum, c) => sum + c.creditHours, 0),
    creditsEarned: currentSemesterGradedCredits,
    sgpa: currentSemesterSgpa,
    cgpa:
      currentSemesterSgpa > 0
        ? projectedCgpa(student.previousCgpa, student.completedCredits, currentSemesterSgpa, currentSemesterGradedCredits)
        : student.previousCgpa,
    courses: courses.map((c) => ({
      code: c.code,
      name: c.title,
      creditHours: c.creditHours,
      grade: c.finalGrade || "-",
      points: c.finalGrade ? gradeToGpa(c.finalGrade) : null,
    })),
  };
  const fullTranscript = [...transcript, currentSemesterEntry];



  let screen;
  switch (currentView) {
    case "dashboard":
      screen = <DashboardScreen courses={courses} student={student} onBack={goHome} />;
      break;
    case "attendance":
      screen = <AttendanceScreen courses={courses} onBack={goHome} />;
      break;
    case "marks":
      screen = <MarksScreen courses={courses} onBack={goHome} />;
      break;
    case "calculator":
      screen = <GpaCalculatorScreen courses={courses} student={student} onBack={goHome} />;
      break;
          case "feedback":
      screen = <FeedbackScreen courses={courses} onBack={goHome} />;
      break;
    case "notifications":
      screen = (
        <NotificationsScreen
          notifications={notifications}
          onBack={goHome}
          onMarkRead={openNotification}
          onMarkAllRead={markAllNotificationsRead}
        />
      );
      break;
      case "fee":
      screen = <FeeChallanScreen challans={feeChallans} onBack={goHome} onPayChallan={payFeeChallan} />;
      break;
        case "transcript":
      screen = <TranscriptScreen transcript={fullTranscript} onBack={goHome} />;
      break;
    default:
      screen = (
        <HomeScreen
          student={student}
          courses={courses}
          unreadCount={unreadCount}
          onNavigate={setCurrentView}
          onOpenNotifications={() => setCurrentView("notifications")}
          onSimulateUpdate={simulateUpdate}
        />
      );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>{screen}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.primary },
  container: { flex: 1, backgroundColor: colors.background },
});
