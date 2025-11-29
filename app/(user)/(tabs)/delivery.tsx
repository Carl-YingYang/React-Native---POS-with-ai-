import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F7F9FC";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1E1E2C";
const TEXT_MUTED = "#6B7280";

const MOCK_ORDERS = [
  {
    id: "1",
    orderId: "#12345",
    restaurant: "Jollibee",
    items: "Chickenjoy (2), Jolly Spaghetti",
    total: "₱258.00",
    status: "On the way",
    eta: "24 mins",
  },
  {
    id: "2",
    orderId: "#12344",
    restaurant: "McDonald's",
    items: "Big Mac Meal, McFlurry",
    total: "₱195.00",
    status: "Preparing",
    eta: "35 mins",
  },
];

const PAST_ORDERS = [
  {
    id: "3",
    orderId: "#12340",
    restaurant: "KFC",
    items: "Bucket Meal, Mashed Potato",
    total: "₱450.00",
    date: "Oct 8, 2025",
    status: "Delivered",
  },
  {
    id: "4",
    orderId: "#12335",
    restaurant: "Pizza Hut",
    items: "Large Hawaiian Pizza",
    total: "₱385.00",
    date: "Oct 5, 2025",
    status: "Delivered",
  },
];

export default function UserDeliveryScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("active");

  const OrderCard = ({ order, isActive }: any) => (
    <TouchableOpacity
      style={styles.orderCard}
      onPress={() => isActive && router.push("/(user)/subscreens/active-delivery")}
    >
      <View style={styles.orderHeader}>
        <View>
          <Text style={styles.orderId}>{order.orderId}</Text>
          <Text style={styles.restaurant}>{order.restaurant}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                order.status === "On the way"
                  ? "#FFC30025"
                  : order.status === "Preparing"
                  ? "#4B008225"
                  : "#16A34A25",
            },
          ]}
        >
          <Text
            style={[
              styles.statusText,
              {
                color:
                  order.status === "On the way"
                    ? "#FFC300"
                    : order.status === "Preparing"
                    ? THEME_COLOR
                    : "#16A34A",
              },
            ]}
          >
            {order.status}
          </Text>
        </View>
      </View>

      <Text style={styles.items} numberOfLines={1}>
        {order.items}
      </Text>

      <View style={styles.orderFooter}>
        <Text style={styles.total}>{order.total}</Text>
        {isActive ? (
          <Text style={styles.eta}>
            <Ionicons name="time-outline" size={14} /> {order.eta}
          </Text>
        ) : (
          <Text style={styles.date}>{order.date}</Text>
        )}
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      {/* Header */}
      <View style={styles.headerWrapper}>
        <View style={styles.header}>
          <Ionicons name="cube-outline" size={22} color={TEXT_DARK} />
          <Text style={styles.headerTitle}>My Deliveries</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === "active" && styles.activeTab]}
            onPress={() => setActiveTab("active")}
          >
            <Text
              style={[styles.tabText, activeTab === "active" && styles.activeTabText]}
            >
              Active
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === "history" && styles.activeTab]}
            onPress={() => setActiveTab("history")}
          >
            <Text
              style={[styles.tabText, activeTab === "history" && styles.activeTabText]}
            >
              History
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "active" ? (
          MOCK_ORDERS.length > 0 ? (
            MOCK_ORDERS.map((order) => (
              <OrderCard key={order.id} order={order} isActive />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📦</Text>
              <Text style={styles.emptyTitle}>No Active Deliveries</Text>
              <Text style={styles.emptyText}>
                Place an order to track it here!
              </Text>
              <TouchableOpacity
                style={styles.browseButton}
                onPress={() => router.push("../(user)/delivery")}
              >
                <Text style={styles.browseText}>Browse Restaurants</Text>
              </TouchableOpacity>
            </View>
          )
        ) : (
          PAST_ORDERS.length > 0 ? (
            PAST_ORDERS.map((order) => (
              <OrderCard key={order.id} order={order} isActive={false} />
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyIcon}>📋</Text>
              <Text style={styles.emptyTitle}>No Order History</Text>
              <Text style={styles.emptyText}>
                Your past orders will appear here!
              </Text>
            </View>
          )
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerWrapper: {
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 18,
    backgroundColor: CARD_BG,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  header: { flexDirection: "row", alignItems: "center", marginBottom: 16 },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK, marginLeft: 8 },
  tabs: {
    flexDirection: "row",
    backgroundColor: BG_COLOR,
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: "center",
    borderRadius: 8,
  },
  activeTab: { backgroundColor: THEME_COLOR },
  tabText: { fontSize: 14, fontWeight: "600", color: TEXT_MUTED },
  activeTabText: { color: "#fff" },
  scrollContainer: { flex: 1 },
  scrollContent: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 40 },
  orderCard: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  orderId: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  restaurant: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "600" },
  items: { fontSize: 14, color: TEXT_MUTED, marginBottom: 12 },
  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  total: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  eta: { fontSize: 13, fontWeight: "600", color: "#FFC300" },
  date: { fontSize: 13, color: TEXT_MUTED },
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 80,
    paddingHorizontal: 40,
  },
  emptyIcon: { fontSize: 80, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: TEXT_DARK, marginBottom: 8 },
  emptyText: { fontSize: 14, color: TEXT_MUTED, textAlign: "center", marginBottom: 24 },
  browseButton: {
    backgroundColor: THEME_COLOR,
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 12,
  },
  browseText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});