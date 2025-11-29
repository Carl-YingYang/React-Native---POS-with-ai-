import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F9F9F9";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_MUTED = "#666";

const ORDERS = [
  { id: "1", orderId: "#12345", customer: "Juan Dela Cruz", items: 3, total: "₱850", status: "Pending" },
  { id: "2", orderId: "#12344", customer: "Maria Santos", items: 2, total: "₱650", status: "Preparing" },
  { id: "3", orderId: "#12343", customer: "Pedro Reyes", items: 5, total: "₱1,200", status: "Ready" },
  { id: "4", orderId: "#12342", customer: "Sofia Garcia", items: 1, total: "₱350", status: "Completed" },
];

export default function OrderManagementScreen() {
  const router = useRouter();
  const [filter, setFilter] = useState("All");

  const filteredOrders =
    filter === "All"
      ? ORDERS
      : ORDERS.filter((order) => order.status === filter);

  const OrderCard = ({ item }: any) => {
    const statusColor =
      item.status === "Pending"
        ? "#F59E0B"
        : item.status === "Preparing"
        ? "#3B82F6"
        : item.status === "Ready"
        ? "#10B981"
        : "#6B7280";

    return (
      <TouchableOpacity style={styles.orderCard}>
        <View style={styles.orderHeader}>
          <View>
            <Text style={styles.orderId}>{item.orderId}</Text>
            <Text style={styles.customer}>{item.customer}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + "20" }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>
              {item.status}
            </Text>
          </View>
        </View>
        <View style={styles.orderFooter}>
          <Text style={styles.orderInfo}>{item.items} items</Text>
          <Text style={styles.orderTotal}>{item.total}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {["All", "Pending", "Preparing", "Ready", "Completed"].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.filterTab, filter === tab && styles.filterTabActive]}
            onPress={() => setFilter(tab)}
          >
            <Text
              style={[
                styles.filterText,
                filter === tab && styles.filterTextActive,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={filteredOrders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <OrderCard item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  filterContainer: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: CARD_BG,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  filterTab: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: BG_COLOR,
  },
  filterTabActive: { backgroundColor: THEME_COLOR },
  filterText: { fontSize: 13, fontWeight: "600", color: TEXT_DARK },
  filterTextActive: { color: "#fff" },
  list: { padding: 20 },
  orderCard: {
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderId: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  customer: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: "700" },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderInfo: { fontSize: 13, color: TEXT_MUTED },
  orderTotal: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
});