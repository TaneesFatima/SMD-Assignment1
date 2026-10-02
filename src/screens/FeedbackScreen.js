import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import Header from "../components/Header";
import Badge from "../components/Badge";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme/colors";

/**
 * Course Feedback screen — opened from Home is intentionally skipped; it's
 * reached the same way the real "Course Feedback Window Open" notification
 * works, via its `targetView` (see App.js). Data-driven: maps over `courses`
 * and reads each course's own `feedbackStatus` field — nothing is hard-coded
 * per course.
 */
export default function FeedbackScreen({ courses, onBack }) {
  const pendingCount = courses.filter((c) => c.feedbackStatus !== "submitted").length;

  return (
    <View style={styles.screen}>
      <Header
        title="Course Feedback"
        subtitle={pendingCount > 0 ? `${pendingCount} course(s) pending` : "All feedback submitted"}
        onBack={onBack}
      />
      <FlatList
        data={courses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.banner}>
            <Text style={styles.bannerText}>
              Course feedback for this semester is not open on FLEX.
            </Text>
          </View>
        }
        renderItem={({ item, index }) => {
          const submitted = item.feedbackStatus === "submitted";
          return (
            <View style={styles.row}>
              <Text style={styles.sno}>{index + 1}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.code}>{item.code}</Text>
                <Text style={styles.name}>{item.title}</Text>
              </View>
              <Text style={styles.credits}>{item.creditHours} Cr</Text>
              <Badge
                label={submitted ? "Submitted" : "Not Submitted"}
                tone={submitted ? "success" : "danger"}
              />
            </View>
          );
        }}
        ListEmptyComponent={
          <EmptyState icon="📝" title="No courses" message="Your enrolled courses will appear here once registered." />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  list: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 20 },
  banner: {
    backgroundColor: colors.warningBg,
    borderWidth: 1,
    borderColor: colors.warning,
    borderRadius: 12,
    padding: 12,
    marginBottom: 14,
  },
  bannerText: { fontSize: 12.5, color: colors.textPrimary, lineHeight: 18 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  sno: { width: 22, fontSize: 12.5, color: colors.textMuted, fontWeight: "700" },
  code: { fontSize: 12, color: colors.textMuted, fontWeight: "600" },
  name: { fontSize: 14, color: colors.textPrimary, fontWeight: "700", marginTop: 2 },
  credits: { fontSize: 12.5, color: colors.textSecondary, marginRight: 10 },
});
