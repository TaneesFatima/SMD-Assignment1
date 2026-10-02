import React, { useState, useMemo } from "react";
import { View, Text, TextInput, FlatList, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import Header from "../components/Header";
import CourseAttendanceCard from "../components/CourseAttendanceCard";
import AttendanceCalculatorCard from "../components/AttendanceCalculatorCard";
import EmptyState from "../components/EmptyState";
import { colors, attendanceColor } from "../theme/colors";
import { calcAttendancePercent, attendanceStatus, ATTENDANCE_WARNING_THRESHOLD } from "../utils/helpers";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "warning", label: "At Risk" },
  { key: "critical", label: "Critical" },
];

const TABS = [
  { key: "list", label: "My Courses" },
  { key: "calculator", label: "Calculator" },
];

/**
 * Attendance screen with two tabs sharing one piece of state (`activeTab`):
 * the course list (search + filter + conditional empty state) and the
 * Attendance Calculator. This is the "switch views via state" pattern used
 * everywhere in this app, just nested one level inside a single screen.
 */
export default function AttendanceScreen({ courses, onBack }) {
  const [activeTab, setActiveTab] = useState("list");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    return courses
      .map((c) => ({
        ...c,
        percent: calcAttendancePercent(c.attendance.present, c.attendance.total),
      }))
      .filter((c) => {
        const matchesQuery =
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.code.toLowerCase().includes(query.toLowerCase());
        if (!matchesQuery) return false;
        if (filter === "all") return true;
        return attendanceStatus(c.percent) === filter;
      })
      .sort((a, b) => a.percent - b.percent);
  }, [courses, query, filter]);

  const overallAvg = Math.round(
    courses.reduce((s, c) => s + calcAttendancePercent(c.attendance.present, c.attendance.total), 0) /
      courses.length
  );

  // Seed the calculator with the worst-performing course so it opens on
  // something immediately useful rather than blank fields.
  const worstCourse = useMemo(
    () =>
      [...courses].sort(
        (a, b) =>
          calcAttendancePercent(a.attendance.present, a.attendance.total) -
          calcAttendancePercent(b.attendance.present, b.attendance.total)
      )[0],
    [courses]
  );

  return (
    <View style={styles.screen}>
      <Header title="Attendance" subtitle={`Overall average: ${overallAvg}%`} onBack={onBack} />

      <View style={styles.tabRow}>
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, active && styles.tabActive]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.tabText, active && styles.tabTextActive]}>{tab.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {activeTab === "calculator" ? (
        <ScrollView contentContainerStyle={styles.calcBody} showsVerticalScrollIndicator={false}>
          <AttendanceCalculatorCard
            defaultPresent={worstCourse?.attendance.present}
            defaultTotal={worstCourse?.attendance.total}
          />
        </ScrollView>
      ) : (
        <>
          <View style={styles.controls}>
            <TextInput
              style={styles.search}
              placeholder="Search by course name or code..."
              placeholderTextColor={colors.textMuted}
              value={query}
              onChangeText={setQuery}
            />
            <View style={styles.filterRow}>
              {FILTERS.map((f) => {
                const active = filter === f.key;
                return (
                  <TouchableOpacity
                    key={f.key}
                    style={[styles.filterChip, active && styles.filterChipActive]}
                    onPress={() => setFilter(f.key)}
                  >
                    <Text style={[styles.filterText, active && styles.filterTextActive]}>
                      {f.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <FlatList
            data={filtered}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => <CourseAttendanceCard course={item} />}
            ListEmptyComponent={
              <EmptyState
                icon="🔍"
                title="No matching courses"
                message={
                  query
                    ? `Nothing matches "${query}" with the selected filter.`
                    : "No courses fall in this attendance category right now."
                }
              />
            }
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.legend}>
            <Text style={styles.legendText}>
              Warning threshold: courses below {ATTENDANCE_WARNING_THRESHOLD}% attendance are flagged{" "}
              <Text style={{ color: attendanceColor(60), fontWeight: "700" }}>at risk</Text>.
            </Text>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  tabRow: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginTop: 16,
    backgroundColor: colors.border,
    borderRadius: 12,
    padding: 4,
  },
  tab: { flex: 1, paddingVertical: 9, borderRadius: 9, alignItems: "center" },
  tabActive: { backgroundColor: colors.card },
  tabText: { fontSize: 13, fontWeight: "700", color: colors.textSecondary },
  tabTextActive: { color: colors.primary },
  calcBody: { padding: 20, paddingBottom: 40 },
  controls: { paddingHorizontal: 20, paddingTop: 16 },
  search: {
    backgroundColor: colors.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 14,
    borderWidth: 1.5,
    borderColor: colors.border,
    marginBottom: 12,
  },
  filterRow: { flexDirection: "row", marginBottom: 8 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.card,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  filterText: { fontSize: 12.5, color: colors.textSecondary, fontWeight: "600" },
  filterTextActive: { color: colors.white },
  list: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 20 },
  legend: { paddingHorizontal: 20, paddingBottom: 16 },
  legendText: { fontSize: 11.5, color: colors.textMuted, lineHeight: 16 },
});
