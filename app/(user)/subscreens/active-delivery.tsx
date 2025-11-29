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
import MapView, { Marker, Polyline } from "react-native-maps";

const THEME_COLOR = "#4B0082";
const ACCENT_COLOR = "#FFC300";
const BG_COLOR = "#F7F9FC";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1E1E2C";
const TEXT_MUTED = "#6B7280";

const DELIVERY_INFO = {
  orderId: "#12345",
  restaurant: "Jollibee",
  status: "On the way",
  eta: "24 mins",
  driver: {
    name: "Michael Cruz",
    phone: "0917-xxx-xxxx",
  },
  destination: {
    latitude: 14.821,
    longitude: 120.957,
    address: "Blk 3 Lot 5, San Fernando, Pampanga",
  },
};

const DRIVER_LOCATION = {
  latitude: 14.8181,
  longitude: 120.9563,
};

export default function ActiveDeliveryScreen() {
  const router = useRouter();
  const [status] = useState(DELIVERY_INFO.status);
  const [driverLocation] = useState(DRIVER_LOCATION);

  const getStatusColor = () => {
    switch (status) {
      case "Preparing": return THEME_COLOR;
      case "On the way": return ACCENT_COLOR;
      case "Delivered": return "#16A34A";
      default: return TEXT_MUTED;
    }
  };

  const progressWidth =
    status === "Preparing" ? "33%" : status === "On the way" ? "70%" : "100%";

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />


      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Order Info */}
        <View style={styles.orderCard}>
          <View style={styles.orderHeader}>
            <View>
              <Text style={styles.orderId}>Order {DELIVERY_INFO.orderId}</Text>
              <Text style={styles.restaurantName}>{DELIVERY_INFO.restaurant}</Text>
            </View>
            <View style={[styles.statusBadge, { backgroundColor: getStatusColor() + "25" }]}>
              <Text style={[styles.statusText, { color: getStatusColor() }]}>
                {status}
              </Text>
            </View>
          </View>

          <Text style={styles.infoText}>
            <Ionicons name="time-outline" size={16} color={TEXT_MUTED} /> ETA:{" "}
            <Text style={styles.eta}>{DELIVERY_INFO.eta}</Text>
          </Text>
          <Text style={styles.infoText}>
            <Ionicons name="location-outline" size={16} color={TEXT_MUTED} />{" "}
            {DELIVERY_INFO.destination.address}
          </Text>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressCard}>
          <Text style={styles.sectionTitle}>Delivery Progress</Text>
          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarFill,
                { width: progressWidth, backgroundColor: getStatusColor() },
              ]}
            />
          </View>
          <View style={styles.progressSteps}>
            <Text style={[styles.stepLabel, status === "Preparing" && styles.activeStep]}>
              Preparing
            </Text>
            <Text style={[styles.stepLabel, status === "On the way" && styles.activeStep]}>
              On the way
            </Text>
            <Text style={[styles.stepLabel, status === "Delivered" && styles.activeStep]}>
              Delivered
            </Text>
          </View>
        </View>

        {/* Map */}
        <Text style={styles.mapTitle}>Live Tracking</Text>
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: driverLocation.latitude,
              longitude: driverLocation.longitude,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
          >
            <Marker coordinate={driverLocation} title="Driver" description="Your delivery is here" />
            <Marker
              coordinate={DELIVERY_INFO.destination}
              title="Destination"
              description="Your address"
              pinColor={THEME_COLOR}
            />
            <Polyline
              coordinates={[driverLocation, DELIVERY_INFO.destination]}
              strokeColor={ACCENT_COLOR}
              strokeWidth={4}
            />
          </MapView>
        </View>

        {/* Driver Info */}
        <View style={styles.driverCard}>
          <Text style={styles.sectionTitle}>Your Rider</Text>
          <View style={styles.driverRow}>
            <View style={styles.driverIcon}>
              <Ionicons name="person-circle-outline" size={40} color={THEME_COLOR} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.driverName}>{DELIVERY_INFO.driver.name}</Text>
              <Text style={styles.driverContact}>{DELIVERY_INFO.driver.phone}</Text>
            </View>
            <TouchableOpacity style={styles.callButton}>
              <Ionicons name="call-outline" size={20} color="#fff" />
              <Text style={styles.callText}>Call</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Cancel Button */}
        <TouchableOpacity 
          style={styles.cancelButton}
          onPress={() => router.push("/(user)/subscreens/cancel-order")}
        >
          <Text style={styles.cancelText}>Cancel Order</Text>
        </TouchableOpacity>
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
  scrollContainer: { flex: 1 },
  scrollContent: { paddingHorizontal: 18, paddingTop: 20, paddingBottom: 40 },
  orderCard: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  orderId: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  restaurantName: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  statusBadge: { paddingVertical: 4, paddingHorizontal: 10, borderRadius: 20 },
  statusText: { fontSize: 12, fontWeight: "600" },
  infoText: { fontSize: 13, color: TEXT_MUTED, marginTop: 4 },
  eta: { fontWeight: "700", color: TEXT_DARK },
  progressCard: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  sectionTitle: { fontSize: 15, fontWeight: "700", color: THEME_COLOR, marginBottom: 10 },
  progressBarBackground: {
    height: 10,
    backgroundColor: "#E5E7EB",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 10 },
  progressSteps: { flexDirection: "row", justifyContent: "space-between", marginTop: 6 },
  stepLabel: { fontSize: 12, color: TEXT_MUTED, fontWeight: "500" },
  activeStep: { color: THEME_COLOR, fontWeight: "700" },
  mapTitle: { fontSize: 15, fontWeight: "700", color: THEME_COLOR, marginBottom: 8, marginLeft: 5 },
  mapContainer: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    elevation: 3,
    overflow: "hidden",
  },
  map: { height: 240, width: "100%" },
  driverCard: { backgroundColor: CARD_BG, borderRadius: 12, padding: 16, elevation: 2, marginBottom: 20 },
  driverRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  driverIcon: { marginRight: 12 },
  driverName: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  driverContact: { fontSize: 13, color: TEXT_MUTED },
  callButton: {
    backgroundColor: THEME_COLOR,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  callText: { color: "#fff", fontWeight: "600", marginLeft: 5, fontSize: 13 },
  cancelButton: {
    backgroundColor: "#EF4444",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  cancelText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});