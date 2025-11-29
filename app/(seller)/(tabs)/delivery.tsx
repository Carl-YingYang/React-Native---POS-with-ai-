// app/(seller)/delivery.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

// --- MANG INASAL THEME ---
const THEME_COLOR = "#2E7D32"; // Signature Mang Inasal Green
const ACCENT_COLOR = "#FFD700"; // Gold accent
const BG_COLOR = "#FFFDF5"; // Soft creamy background
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1C1C1C";
const TEXT_MUTED = "#6B7280";
const BORDER_COLOR = "#E0E0E0";
const SUCCESS_COLOR = "#16A34A";
const WARNING_COLOR = "#F59E0B";
const ERROR_COLOR = "#DC2626";

const STATUS_COLORS: Record<string, string> = {
  Delivered: SUCCESS_COLOR,
  "On the way": WARNING_COLOR,
  Preparing: THEME_COLOR,
  Cancelled: ERROR_COLOR,
};

// --- MOCK DATA ---
const MOCK_DELIVERIES = [
  {
    id: "1",
    orderId: "#12345",
    customer: "Juan Dela Cruz",
    status: "On the way",
    eta: "25 mins",
    phone: "0917xxxxxxx",
  },
  {
    id: "2",
    orderId: "#12344",
    customer: "Maria Santos",
    status: "Preparing",
    eta: "—",
    phone: "0917xxxxxxx",
  },
  {
    id: "3",
    orderId: "#12343",
    customer: "Pedro Reyes",
    status: "Delivered",
    eta: "Completed",
    phone: "0917xxxxxxx",
  },
  {
    id: "4",
    orderId: "#12342",
    customer: "Sofia Garcia",
    status: "Preparing",
    eta: "—",
    phone: "0917xxxxxxx",
  },
  {
    id: "5",
    orderId: "#12341",
    customer: "Mark Torres",
    status: "On the way",
    eta: "40 mins",
    phone: "0917xxxxxxx",
  },
];

// --- SUB COMPONENTS ---
const DeliveryCard = ({ item, router }: { item: any; router: any }) => {
  const statusColor = STATUS_COLORS[item.status] || THEME_COLOR;
  const isActionButtonVisible = item.status === "On the way";

  return (
    <TouchableOpacity
      style={[styles.deliveryCard, { borderLeftColor: statusColor }]}
      activeOpacity={0.9}
      onPress={() =>
        router.push({
          pathname: "/(seller)/subscreens/delivery-detail",
          params: {
            orderId: item.orderId,
            customer: item.customer,
            status: item.status,
            eta: item.eta,
            phone: item.phone,
          },
        })
      }
    >
      {/* Left Side */}
      <View style={styles.cardDetails}>
        <Text style={styles.orderId}>{item.orderId}</Text>
        <Text style={styles.customer}>{item.customer}</Text>
        <View
          style={[styles.statusBadge, { backgroundColor: statusColor + "22" }]}
        >
          <Text style={[styles.statusText, { color: statusColor }]}>
            {item.status}
          </Text>
        </View>
      </View>

      {/* Right Side */}
      <View style={styles.cardRightSection}>
        <Text style={styles.etaLabel}>ETA</Text>
        <Text style={styles.etaValue}>{item.eta}</Text>

        {isActionButtonVisible && (
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: statusColor }]}
            onPress={(e) => {
              e.stopPropagation();
              console.log(`Calling rider for ${item.orderId}`);
            }}
          >
            <Ionicons name="call-outline" size={16} color="#fff" />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const SummaryCard = ({
  deliveredCount,
  inProgressCount,
  totalCount,
}: {
  deliveredCount: number;
  inProgressCount: number;
  totalCount: number;
}) => (
  <View style={styles.summaryCard}>
    <Ionicons name="stats-chart-outline" size={22} color={THEME_COLOR} />
    <View style={{ marginLeft: 12, flex: 1 }}>
      <Text style={styles.summaryTitle}>Today’s Delivery Summary</Text>
      <Text style={styles.summarySubtitle}>
        <Text style={{ fontWeight: "700" }}>{totalCount} Total</Text> •{" "}
        <Text style={{ color: SUCCESS_COLOR, fontWeight: "700" }}>
          {deliveredCount} Delivered
        </Text>{" "}
        •{" "}
        <Text style={{ color: WARNING_COLOR, fontWeight: "700" }}>
          {inProgressCount} In Progress
        </Text>
      </Text>
    </View>
  </View>
);

// --- MAIN COMPONENT ---
export default function SellerDeliveryScreen() {
  const router = useRouter();
  const [driverLocation] = useState({
    latitude: 14.8181,
    longitude: 120.9563,
  });

  const { deliveredCount, inProgressCount, totalCount } = useMemo(() => {
    const delivered = MOCK_DELIVERIES.filter(
      (d) => d.status === "Delivered"
    ).length;
    const total = MOCK_DELIVERIES.length;
    const inProgress = total - delivered;
    return {
      deliveredCount: delivered,
      inProgressCount: inProgress,
      totalCount: total,
    };
  }, []);

  const activeDeliveries = MOCK_DELIVERIES.filter(
    (d) => d.status !== "Delivered"
  );
  const completedDeliveries = MOCK_DELIVERIES.filter(
    (d) => d.status === "Delivered"
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      {/* Header / AppBar */}
      <View style={styles.headerWrapper}>
        <View style={styles.header}>
          <Ionicons name="bicycle-outline" size={22} color={THEME_COLOR} />
          <Text style={styles.headerTitle}>Mang Inasal Dispatch Board</Text>
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <SummaryCard
          deliveredCount={deliveredCount}
          inProgressCount={inProgressCount}
          totalCount={totalCount}
        />

        {/* Map Section */}
        <Text style={styles.mapTitle}>Driver Location</Text>
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: driverLocation.latitude,
              longitude: driverLocation.longitude,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
          >
            <Marker
              coordinate={driverLocation}
              title="Driver"
              description="Current Location"
            />
          </MapView>
        </View>

        {/* Active Orders */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            Active Orders ({activeDeliveries.length})
          </Text>
          {activeDeliveries.map((item) => (
            <DeliveryCard key={item.id} item={item} router={router} />
          ))}
        </View>

        {/* Completed Orders */}
        {completedDeliveries.length > 0 && (
          <View
            style={[
              styles.section,
              {
                borderTopWidth: 1,
                borderTopColor: BORDER_COLOR,
                paddingTop: 15,
              },
            ]}
          >
            <Text
              style={[
                styles.sectionTitle,
                { color: SUCCESS_COLOR },
              ]}
            >
              Completed ({completedDeliveries.length})
            </Text>
            {completedDeliveries.slice(0, 2).map((item) => (
              <DeliveryCard key={item.id} item={item} router={router} />
            ))}
            {completedDeliveries.length > 2 && (
              <TouchableOpacity
                style={styles.viewMoreButton}
                onPress={() =>
                  router.push("/(seller)/subscreens/all-deliveries")
                }
              >
                <Text style={styles.viewMoreText}>
                  View All Completed Orders ({completedDeliveries.length})
                </Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

// --- STYLESHEET ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: BG_COLOR,
  },

  // HEADER
  headerWrapper: {
    paddingTop: 40,
    paddingBottom: 15,
    paddingHorizontal: 18,
    backgroundColor: THEME_COLOR,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#fff",
    marginLeft: 10,
  },

  // CONTENT
  scrollContainer: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 40,
  },

  // SUMMARY CARD
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: ACCENT_COLOR,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: TEXT_DARK,
  },
  summarySubtitle: { fontSize: 12, color: TEXT_MUTED, marginTop: 4 },

  // MAP
  mapTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: THEME_COLOR,
    marginBottom: 8,
    marginLeft: 5,
  },
  mapContainer: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: BORDER_COLOR,
    elevation: 2,
    overflow: "hidden",
  },
  map: {
    height: 220,
    width: "100%",
  },

  // SECTIONS
  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: THEME_COLOR,
    marginBottom: 12,
  },

  // DELIVERY CARD
  deliveryCard: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    borderWidth: 1,
    borderLeftWidth: 5,
    borderColor: BORDER_COLOR,
    elevation: 2,
  },
  cardDetails: { flex: 1 },
  orderId: { fontSize: 14, fontWeight: "700", color: TEXT_DARK },
  customer: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  statusBadge: {
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 8,
  },
  statusText: { fontSize: 11, fontWeight: "600" },
  cardRightSection: { alignItems: "flex-end", minWidth: 80, marginLeft: 10 },
  etaLabel: {
    fontSize: 10,
    color: TEXT_MUTED,
    fontWeight: "600",
    textTransform: "uppercase",
  },
  etaValue: {
    fontSize: 16,
    fontWeight: "700",
    color: TEXT_DARK,
    marginBottom: 8,
  },
  actionButton: {
    padding: 6,
    borderRadius: 6,
  },

  // VIEW MORE
  viewMoreButton: {
    marginTop: 10,
    padding: 10,
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 8,
  },
  viewMoreText: {
    fontSize: 12,
    fontWeight: "600",
    color: TEXT_DARK,
  },
});
