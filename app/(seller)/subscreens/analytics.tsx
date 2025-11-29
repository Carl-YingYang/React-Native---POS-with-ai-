import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#0077B6";
const BG_COLOR = "#F4F8FB";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#2C3E50";
const TEXT_MUTED = "#95A5A6";

export default function AnalyticsScreen() {
  const router = useRouter();

  const StatCard = ({ icon, label, value, color }: any) => (
    <View style={styles.statCard}>
      <Ionicons name={icon} size={24} color={color} />
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>{value}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <TouchableOpacity style={[styles.periodButton, styles.periodActive]}>
            <Text style={styles.periodTextActive}>Today</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.periodButton}>
            <Text style={styles.periodText}>Week</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.periodButton}>
            <Text style={styles.periodText}>Month</Text>
          </TouchableOpacity>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          <StatCard icon="cash-outline" label="Revenue" value="₱18,500" color="#10B981" />
          <StatCard icon="receipt-outline" label="Orders" value="58" color={THEME_COLOR} />
          <StatCard icon="people-outline" label="Customers" value="42" color="#F59E0B" />
          <StatCard icon="star-outline" label="Rating" value="4.8" color="#EF4444" />
        </View>

        {/* Top Selling Items */}
        <Text style={styles.sectionTitle}>Top Selling Items</Text>
        <View style={styles.itemCard}>
          <Text style={styles.itemIcon}>🐟</Text>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>Grilled Tuna Belly</Text>
            <Text style={styles.itemSales}>25 orders • ₱8,750</Text>
          </View>
        </View>
        <View style={styles.itemCard}>
          <Text style={styles.itemIcon}>🦐</Text>
          <View style={styles.itemInfo}>
            <Text style={styles.itemName}>Garlic Butter Shrimp</Text>
            <Text style={styles.itemSales}>18 orders • ₱5,040</Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  content: { padding: 20 },
  periodSelector: {
    flexDirection: "row",
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 8,
  },
  periodActive: { backgroundColor: THEME_COLOR },
  periodText: { fontSize: 14, fontWeight: "600", color: TEXT_DARK },
  periodTextActive: { fontSize: 14, fontWeight: "600", color: "#fff" },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statCard: {
    width: "48%",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  statLabel: { fontSize: 13, color: TEXT_MUTED, marginTop: 8, fontWeight: "600" },
  statValue: { fontSize: 20, fontWeight: "700", color: TEXT_DARK, marginTop: 4 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: TEXT_DARK, marginBottom: 15 },
  itemCard: {
    flexDirection: "row",
    backgroundColor: CARD_BG,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  itemIcon: { fontSize: 40, marginRight: 15 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  itemSales: { fontSize: 13, color: TEXT_MUTED, marginTop: 4 },
});