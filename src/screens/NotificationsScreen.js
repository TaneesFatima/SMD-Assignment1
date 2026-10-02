import React, { useMemo } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";
import Header from "../components/Header";
import NotificationItem from "../components/NotificationItem";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme/colors";

/** Notifications inbox — where grade/fee/feedback/attendance alerts surface. */
export default function NotificationsScreen({ notifications, onBack, onMarkRead, onMarkAllRead }) {
  const sorted = useMemo(
    () => [...notifications].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
    [notifications]
  );
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <View style={styles.screen}>
      <Header
        title="Notifications"
        subtitle={unreadCount > 0 ? `${unreadCount} unread` : "You're all caught up"}
        onBack={onBack}
      />

      {unreadCount > 0 ? (
        <TouchableOpacity style={styles.markAllBtn} onPress={onMarkAllRead}>
          <Text style={styles.markAllText}>Mark all as read</Text>
        </TouchableOpacity>
      ) : null}

      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <NotificationItem notification={item} onPress={onMarkRead} />}
        ListEmptyComponent={
          <EmptyState icon="🔔" title="No notifications" message="Grade uploads, fee challans, and feedback reminders will show up here." />
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  markAllBtn: { alignSelf: "flex-end", marginRight: 20, marginTop: 14, marginBottom: 4 },
  markAllText: { color: colors.accent, fontSize: 13, fontWeight: "700" },
  list: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 20 },
});
