import { Ionicons } from "@expo/vector-icons";
import React, { JSX, useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker, Polyline } from "react-native-maps";

// ✅ DINAGDAG: Kailangan para sa router at balance context
import { useBalance } from "@/contexts/BalanceContext";
import { useRouter } from "expo-router";

// === UPDATED THEME COLORS (Based on the new UI Style) ===
const COLORS = {
  primary: "#4B0082",
  accent: "#7A52AA",
  success: "#10B981",
  warning: "#F59E0B",
  danger: "#EF4444",
  background: "#F2F4F8",
  card: "#FFFFFF",
  text: "#1F2937",
  muted: "#6B7280",
  subtle: "#E0E3EB",
};

const SPACING = { xs: 4, s: 8, m: 12, l: 18, xl: 24 };
const RADIUS = 14;
const { height } = Dimensions.get("window");

// === MOCK DATA ===
interface Assignment {
  id: string;
  orderId: string;
  pickup: string;
  dropoff: string;
  eta: string;
  status: string;
}

// ✅ Ito ang mock data na nasa code mo na. Tama na ito.
const PENDING_ASSIGNMENTS: Assignment[] = [
  { id: "1", orderId: "ORD-2001", pickup: "Jollibee Sta. Maria", dropoff: "Brgy. Pulong Buhangin", eta: "12 mins", status: "Pending" },
  { id: "4", orderId: "ORD-2005", pickup: "Mang Inasal Guiguinto", dropoff: "Poblacion", eta: "7 mins", status: "Pending" },
  { id: "6", orderId: "ORD-2007", pickup: "7-Eleven Malolos", dropoff: "San Pablo", eta: "8 mins", status: "Pending" },
];

const IN_PROCESS_ASSIGNMENTS: Assignment[] = [
  { id: "2", orderId: "ORD-2002", pickup: "McDo Bocaue", dropoff: "Brgy. Turo", eta: "5 mins", status: "On the way" },
  { id: "5", orderId: "ORD-2006", pickup: "Chowking Baliwag", dropoff: "Bagong Nayon", eta: "10 mins", status: "On the way" },
  { id: "7", orderId: "ORD-2010", pickup: "Greenwich Plaridel", dropoff: "Sto. Niño", eta: "15 mins", status: "On the way" },
];

const FINISHED_ASSIGNMENTS: Assignment[] = [
  { id: "3", orderId: "ORD-1999", pickup: "Starbucks Malolos", dropoff: "City Hall Annex", eta: "Completed", status: "Finished" },
];

const ALL_ASSIGNMENTS = [...PENDING_ASSIGNMENTS, ...IN_PROCESS_ASSIGNMENTS, ...FINISHED_ASSIGNMENTS];

interface DeliveryPoint {
  id: number;
  title: string;
  latitude: number;
  longitude: number;
}

const DELIVERY_POINTS: DeliveryPoint[] = [
  { id: 1, title: "Pickup: Jollibee Sta. Maria", latitude: 14.832, longitude: 120.982 },
  { id: 2, title: "Dropoff: Brgy. Pulong Buhangin", latitude: 14.857, longitude: 120.978 },
];

// === MOVED InfoRow OUTSIDE ===
interface InfoRowProps {
  icon: keyof typeof Ionicons.glyphMap; // ✅ Inayos ang type
  label: string;
  value: string;
  color: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value, color }) => (
  <View style={styles.infoRow}>
    <Ionicons name={icon} size={18} color={color} style={{ width: 25 }} />
    <View style={{ flex: 1 }}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

// === COMPONENT: ASSIGNMENT CARD (Refined look) ===
const AssignmentCard = ({ item, onView }: { item: Assignment; onView: () => void }) => {
  const getStatusInfo = (status: string) => {
    switch (status) {
      case "On the way":
        return { color: COLORS.warning, icon: "bicycle-outline" as const };
      case "Pending":
        return { color: COLORS.accent, icon: "list-circle-outline" as const };
      case "Finished":
        return { color: COLORS.success, icon: "checkmark-circle-outline" as const };
      default:
        return { color: COLORS.muted, icon: "alert-circle-outline" as const };
    }
  };

  const statusInfo = getStatusInfo(item.status);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{item.orderId}</Text>
        <View style={[styles.badge, { backgroundColor: statusInfo.color }]}>
          <Ionicons name={statusInfo.icon} size={12} color={COLORS.card} style={{ marginRight: 4 }} />
          <Text style={styles.badgeText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <View style={styles.locationRow}>
          <Ionicons name="arrow-up-circle-outline" size={14} color={COLORS.success} />
          <Text style={styles.locationText}> {item.pickup}</Text>
        </View>
        <View style={styles.locationRow}>
          <Ionicons name="arrow-down-circle-outline" size={14} color={COLORS.danger} />
          <Text style={styles.locationText}> {item.dropoff}</Text>
        </View>
      </View>

      <View style={styles.cardFooter}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Ionicons name="time-outline" size={14} color={COLORS.muted} />
          <Text style={styles.cardEta}> {item.eta}</Text>
        </View>
        <TouchableOpacity style={styles.detailsBtn} onPress={onView}>
          <Text style={styles.detailsBtnText}>View Details</Text>
          <Ionicons name="arrow-forward-outline" size={14} color={COLORS.card} style={{ marginLeft: 4 }} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

// === COMPONENT: TASK SECTION ===
const TaskSection = ({
  title,
  data,
  onViewDetails,
}: {
  title: string;
  data: Assignment[];
  onViewDetails: () => void;
}) => (
  <View style={styles.sectionContainer}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>
        {title} ({data.length})
      </Text>
      <TouchableOpacity>
        <Text style={styles.viewAllText}>View All</Text>
      </TouchableOpacity>
    </View>

    <View style={styles.sectionList}>
      {data.map((item) => (
        <AssignmentCard
          key={item.id}
          item={item}
          onView={onViewDetails}
        />
      ))}
    </View>
  </View>
);

// === MAIN SCREEN ===
export default function DriverDeliveryScreen(): JSX.Element {
  const [view, setView] = useState<"home" | "map">("home");
  const [searchTerm, setSearchTerm] = useState('');

  const router = useRouter(); // ✅ Dinagdag ang router
  const { balance } = useBalance(); // ✅ Inayos ang import

  // Filter assignments based on search term
  const filterAssignments = (data: Assignment[]) => {
    if (!searchTerm) return data;
    const lowerCaseSearch = searchTerm.toLowerCase();
    return data.filter(item =>
      item.orderId.toLowerCase().includes(lowerCaseSearch) ||
      item.pickup.toLowerCase().includes(lowerCaseSearch) ||
      item.dropoff.toLowerCase().includes(lowerCaseSearch)
    );
  };

  // Home Screen View (Assignment List)
  const renderHomeScreen = () => (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

      {/* SUMMARY CARD */}
      <View style={styles.summaryCard}>
        <Ionicons name="wallet-outline" size={26} color={COLORS.primary} style={{ marginRight: SPACING.m }} />
        <View style={{ flex: 1 }}>
          <Text style={styles.summaryTitle}>Today's Earnings</Text>
          <Text style={styles.summaryValue}>
            ₱{balance.toLocaleString("en-PH", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </Text>
        </View>
        <View style={{ alignItems: "flex-end" }}>
          <Text style={[styles.summaryTitle, { color: COLORS.success, fontWeight: "700" }]}>ONLINE</Text>
          <TouchableOpacity>
            <Text style={{ color: COLORS.accent, fontWeight: "600", fontSize: 12 }}>Go Offline</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color={COLORS.muted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search Order ID, Pickup, or Dropoff..."
          placeholderTextColor={COLORS.muted}
          value={searchTerm}
          onChangeText={setSearchTerm}
        />
        {searchTerm.length > 0 && (
          <TouchableOpacity onPress={() => setSearchTerm('')}>
            <Ionicons name="close-circle" size={20} color={COLORS.muted} />
          </TouchableOpacity>
        )}
      </View>

      {/* GROUPED DELIVERY SECTIONS */}
      {filterAssignments(IN_PROCESS_ASSIGNMENTS).length > 0 && (
        <TaskSection
          title="In Process"
          data={filterAssignments(IN_PROCESS_ASSIGNMENTS)}
          onViewDetails={() => setView("map")}
        />
      )}
      {filterAssignments(PENDING_ASSIGNMENTS).length > 0 && (
        <TaskSection
          title="Pending"
          data={filterAssignments(PENDING_ASSIGNMENTS)}
          onViewDetails={() => setView("map")}
        />
      )}
      {filterAssignments(FINISHED_ASSIGNMENTS).length > 0 && (
        <TaskSection
          title="Finished"
          data={filterAssignments(FINISHED_ASSIGNMENTS)}
          onViewDetails={() => setView("map")}
        />
      )}

      {/* No results message */}
      {searchTerm && filterAssignments(ALL_ASSIGNMENTS).length === 0 && (
        <View style={styles.noResults}>
          <Ionicons name="alert-circle-outline" size={30} color={COLORS.muted} />
          <Text style={styles.noResultsText}>No assignments match your search.</Text>
        </View>
      )}

    </ScrollView>
  );

  // Map Navigator Screen View (For mockup - map will show placeholder)
  const renderMapScreen = () => (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.mapScrollContainer}
      contentContainerStyle={styles.mapScrollContent}
    >

      {/* Map Section */}
      <View style={styles.mapContainer}>
        <MapView
          style={StyleSheet.absoluteFillObject}
          initialRegion={{
            latitude: 14.84,
            longitude: 120.98,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          provider={Platform.OS === 'android' ? 'google' : undefined}
        >
          {DELIVERY_POINTS.map((point, index) => (
            <Marker
              key={point.id}
              coordinate={{ latitude: point.latitude, longitude: point.longitude }}
              title={point.title}
              pinColor={index === 0 ? COLORS.success : COLORS.danger}
            />
          ))}
          <Polyline
            coordinates={DELIVERY_POINTS.map((p) => ({
              latitude: p.latitude,
              longitude: p.longitude,
            }))}
            strokeColor={COLORS.accent}
            strokeWidth={4}
          />
        </MapView>
      </View>

      {/* Bottom Details Section */}
      <View style={styles.detailsContainerFlow}>
        <Text style={styles.mapTitle}>Active Route: ORD-2002</Text>
        <Text style={styles.mapSubtitle}>McDo Bocaue → Brgy. Turo</Text>

        {/* 1. Route Information Card */}
        <View style={styles.mapInfoCard}>
          <Text style={styles.mapCardHeader}>Route Summary</Text>
          <View style={styles.routeInfo}>
            <View style={styles.routeInfoItem}>
              <Ionicons name="time-outline" size={20} color={COLORS.primary} />
              <Text style={styles.routeInfoText}>12 mins</Text>
            </View>
            <View style={styles.routeInfoItem}>
              <Ionicons name="navigate-outline" size={20} color={COLORS.primary} />
              <Text style={styles.routeInfoText}>3.5 km</Text>
            </View>
            <View style={styles.routeInfoItem}>
              <Ionicons name="wallet-outline" size={20} color={COLORS.primary} />
              <Text style={styles.routeInfoText}>₱85.00</Text>
            </View>
          </View>
        </View>

        {/* 2. Customer & Order Details Card */}
        <View style={styles.mapInfoCard}>
          <Text style={styles.mapCardHeader}>Order Details</Text>
          <InfoRow icon="person-outline" label="Customer Name" value="Maria Santos" color={COLORS.text} />
          <InfoRow icon="call-outline" label="Contact Number" value="+63 917 555 1234" color={COLORS.text} />
          <InfoRow icon="location-outline" label="Dropoff Address" value="Lot 21, Brgy. Turo, Bocaue" color={COLORS.danger} />
        </View>

        {/* 3. Items Card */}
        <View style={styles.mapInfoCard}>
          <Text style={styles.mapCardHeader}>Items (5)</Text>
          <InfoRow icon="fast-food-outline" label="McDo Burger" value="x 1" color={COLORS.muted} />
          <InfoRow icon="ice-cream-outline" label="McFlurry" value="x 2" color={COLORS.muted} />
          <InfoRow icon="water-outline" label="Coke Regular" value="x 1" color={COLORS.muted} />
          <InfoRow icon="fast-food-outline" label="Chicken Fillet" value="x 1" color={COLORS.muted} />
          <InfoRow icon="water-outline" label="Coke Large" value="x 1" color={COLORS.muted} />
        </View>

        {/* Action Buttons */}
        <View style={styles.mapActionArea}>
          <TouchableOpacity style={styles.navButton}>
            <Ionicons name="navigate-outline" size={20} color="#fff" style={{ marginRight: 8 }} />
            <Text style={styles.navButtonText}>Start Navigation</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={() => setView("home")}>
            <Ionicons name="arrow-back-outline" size={18} color={COLORS.accent} style={{ marginRight: 6 }} />
            <Text style={styles.backButtonText}>Back to Assignments</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      <View style={styles.appBar}>
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          {view === "map" && (
            <TouchableOpacity onPress={() => setView("home")} style={{ marginRight: SPACING.m }}>
              <Ionicons name="chevron-back-outline" size={28} color={COLORS.card} />
            </TouchableOpacity>
          )}

          <Ionicons
            name={view === "home" ? "bicycle-outline" : "location-outline"}
            size={28}
            color={COLORS.card}
            style={{ marginRight: SPACING.m }}
          />
          <Text style={styles.appBarTitle}>
            {view === "home" ? "Delivery Assignments" : "Route & Order Details"}
          </Text>
        </View>
        <TouchableOpacity>
          <Ionicons
            name={view === "home" ? "map-outline" : "chatbubble-ellipses-outline"}
            size={28}
            color={COLORS.card}
          />
        </TouchableOpacity>
      </View>
      {view === "home" ? renderHomeScreen() : renderMapScreen()}
    </View>
  );
}

// === STYLES ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  appBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.xl,
    paddingTop: Platform.OS === "ios" ? 50 : SPACING.l + 8,
    paddingBottom: SPACING.l + 4,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },
    elevation: 8,
  },
  appBarTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.card,
    letterSpacing: 0.2,
  },
  scrollContent: {
    paddingHorizontal: SPACING.l,
    paddingTop: SPACING.m,
    paddingBottom: SPACING.xl * 2,
  },
  summaryCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: SPACING.l,
    borderRadius: RADIUS + 6,
    marginBottom: SPACING.l,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  summaryTitle: { fontSize: 12, color: COLORS.muted, marginBottom: 2 },
  summaryValue: { fontSize: 24, fontWeight: "800", color: COLORS.text },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    marginBottom: SPACING.xl,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    height: 40,
    fontSize: 15,
    color: COLORS.text,
    marginLeft: SPACING.m,
  },
  noResults: {
    alignItems: 'center',
    padding: SPACING.xl,
    marginTop: SPACING.xl,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
  },
  noResultsText: {
    marginTop: SPACING.s,
    fontSize: 16,
    color: COLORS.muted,
  },
  sectionContainer: {
    backgroundColor: COLORS.card,
    padding: SPACING.l,
    borderRadius: RADIUS + 6,
    marginBottom: SPACING.l,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.m,
    paddingHorizontal: SPACING.s,
  },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  viewAllText: { fontSize: 13, fontWeight: "600", color: COLORS.accent },
  sectionList: {},
  card: {
    backgroundColor: COLORS.background,
    borderRadius: RADIUS - 4,
    padding: SPACING.m,
    marginBottom: SPACING.s,
    shadowColor: "#000",
    shadowOpacity: 0.01,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 0.5,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.xs + 2,
  },
  cardTitle: { fontSize: 15, fontWeight: "700", color: COLORS.primary },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  badgeText: { color: COLORS.card, fontSize: 11, fontWeight: "700" },
  cardBody: { marginVertical: SPACING.xs },
  locationRow: { flexDirection: "row", alignItems: "center", marginVertical: 2 },
  locationText: { fontSize: 13, color: COLORS.text, marginLeft: 4 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: SPACING.s + 2,
    paddingTop: SPACING.s,
    borderTopWidth: 1,
    borderTopColor: COLORS.subtle,
  },
  cardEta: { fontSize: 12, color: COLORS.muted, marginLeft: 4 },
  detailsBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.accent,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  detailsBtnText: { color: COLORS.card, fontSize: 12, fontWeight: "700" },
  mapScrollContainer: {
    flex: 1,
  },
  mapScrollContent: {
    paddingBottom: SPACING.xl * 2,
  },
  mapContainer: {
    height: height * 0.70,
    width: '100%',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 7,
  },
  detailsContainerFlow: {
    paddingHorizontal: SPACING.l,
    paddingTop: SPACING.xl,
    backgroundColor: COLORS.background,
    marginTop: -30,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  mapTitle: { fontSize: 20, fontWeight: "800", color: COLORS.primary, textAlign: 'center', marginBottom: SPACING.xs },
  mapSubtitle: { fontSize: 14, color: COLORS.muted, marginBottom: SPACING.xl, textAlign: 'center' },
  mapInfoCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    padding: SPACING.m,
    marginBottom: SPACING.l,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
  },
  mapCardHeader: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.subtle,
    paddingBottom: SPACING.s,
    marginBottom: SPACING.s,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.s,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.subtle,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.muted,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  routeInfo: {
    flexDirection: "row",
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.m,
  },
  routeInfoItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  routeInfoText: { marginLeft: 6, color: COLORS.text, fontWeight: "600", fontSize: 14 },
  mapActionArea: {
    marginTop: SPACING.xl,
  },
  navButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS + 4,
    paddingVertical: SPACING.m + 4,
    marginBottom: SPACING.m,
  },
  navButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.s,
  },
  backButtonText: { color: COLORS.accent, fontWeight: "600", fontSize: 13 },
});
