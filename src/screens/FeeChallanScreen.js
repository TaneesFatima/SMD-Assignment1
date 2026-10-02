import React, { useState } from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import Header from "../components/Header";
import Badge from "../components/Badge";
import SectionHeading from "../components/SectionHeading";
import PrimaryButton from "../components/PrimaryButton";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme/colors";
import { formatCurrency, formatDate } from "../utils/helpers";

export default function FeeChallanScreen({ challans, onBack, onPayChallan }) {
  const [payingId, setPayingId] = useState(null);

  const current = challans.find((c) => c.status === "unpaid");
  const history = challans.filter((c) => c.id !== current?.id);

  const handlePay = (id) => {
    setPayingId(id);
    setTimeout(() => {
      onPayChallan(id);
      setPayingId(null);
    }, 900);
  };

  return (
    <View style={styles.screen}>
      <Header title="Fee Challan" subtitle="Current & past semester fees" onBack={onBack} />
      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        <SectionHeading title="Current Challan" />
        {current ? (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <View>
                <Text style={styles.semester}>{current.semester}</Text>
                <Text style={styles.voucher}>Voucher #{current.voucherNo}</Text>
              </View>
              <Badge label="Unpaid" tone="danger" />
            </View>

            <Text style={styles.amount}>{formatCurrency(current.amount)}</Text>
            <Text style={styles.dueDate}>Due by {formatDate(current.dueDate)}</Text>

            <View style={styles.breakdown}>
              {current.breakdown.map((b, idx) => (
                <View key={idx} style={styles.breakdownRow}>
                  <Text style={styles.breakdownLabel}>{b.label}</Text>
                  <Text style={styles.breakdownValue}>{formatCurrency(b.amount)}</Text>
                </View>
              ))}
            </View>

            <PrimaryButton
              label={payingId === current.id ? "Processing payment..." : "Pay Now"}
              onPress={() => handlePay(current.id)}
              disabled={payingId === current.id}
            />
          </View>
        ) : (
          <View style={styles.card}>
            <EmptyState icon="✅" title="All fees cleared" message="You have no pending fee challans right now." />
          </View>
        )}

        <SectionHeading title="Payment History" subtitle={`${history.length} record(s)`} />
        {history.length === 0 ? (
          <EmptyState icon="🧾" title="No history yet" message="Past fee challans will be listed here." />
        ) : (
          history.map((h) => (
            <View key={h.id} style={styles.historyRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.historySemester}>{h.semester}</Text>
                <Text style={styles.historyMeta}>
                  {formatCurrency(h.amount)} · Due {formatDate(h.dueDate)}
                </Text>
              </View>
              <Badge
                label={h.status === "paid" ? "Paid" : "Unpaid"}
                tone={h.status === "paid" ? "success" : "danger"}
              />
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: { padding: 20, paddingBottom: 40 },
  card: { backgroundColor: colors.card, borderRadius: 18, padding: 18, marginBottom: 26 },
  cardTop: { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  semester: { fontSize: 15, fontWeight: "700", color: colors.textPrimary },
  voucher: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  amount: { fontSize: 30, fontWeight: "800", color: colors.primary, marginBottom: 2 },
  dueDate: { fontSize: 12.5, color: colors.danger, marginBottom: 14, fontWeight: "600" },
  breakdown: { borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 12, marginBottom: 18 },
  breakdownRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 4 },
  breakdownLabel: { fontSize: 13, color: colors.textSecondary },
  breakdownValue: { fontSize: 13, color: colors.textPrimary, fontWeight: "600" },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },
  historySemester: { fontSize: 14, fontWeight: "700", color: colors.textPrimary },
  historyMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});
