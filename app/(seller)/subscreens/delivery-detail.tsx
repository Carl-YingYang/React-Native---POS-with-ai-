import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import MapView, { Marker } from "react-native-maps";

const THEME_COLOR = "#4B0082";
const ACCENT_COLOR = "#FFC300";
const BG_COLOR = "#F7F9FC";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1E1E2C";
const TEXT_MUTED = "#6B7280";

const STATUS_COLORS: Record<string, string> = {
  Delivered: "#16A34A",
  "On the way": "#EAB308",
  Preparing: THEME_COLOR,
  Cancelled: "#DC2626",
};

export default function DeliveryDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const statusColor = STATUS_COLORS[params.status as string] || THEME_COLOR;

  const handleCallRider = () => {
    Alert.alert("Call Rider", `Calling rider for ${params.orderId}...`);
  };

  const handleUpdateStatus = () => {
    Alert.alert("Update Status", "Status updated successfully!", [
      { text: "OK", onPress: () => router.push("../../(seller)/delivery") },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />


      <ScrollView contentContainerStyle={styles.content}>
        {/* Order Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.orderId}>{params.orderId}</Text>
            <View style={[styles.statusBadge, { backgroundColor: statusColor + "25" }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>
                {params.status}
              </Text>
            </View>
          </View>
          <Text style={styles.customer}>Customer: {params.customer}</Text>
          <Text style={styles.phone}>Phone: {params.phone}</Text>
          <Text style={styles.eta}>ETA: {params.eta}</Text>
        </View>

        {/* Map */}
        <Text style={styles.sectionTitle}>Delivery Location</Text>
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 14.8181,
              longitude: 120.9563,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
          >
            <Marker
              coordinate={{ latitude: 14.8181, longitude: 120.9563 }}
              title="Delivery Location"
            />
          </MapView>
        </View>

        {/* Actions */}
        <View style={styles.actionsContainer}>
          {params.status === "On the way" && (
            <TouchableOpacity style={styles.actionButton} onPress={handleCallRider}>
              <Ionicons name="call-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Call Rider</Text>
            </TouchableOpacity>
          )}

          {params.status !== "Delivered" && (
            <TouchableOpacity
              style={[styles.actionButton, { backgroundColor: "#10B981" }]}
              onPress={handleUpdateStatus}
            >
              <Ionicons name="checkmark-circle-outline" size={20} color="#fff" />
              <Text style={styles.actionButtonText}>Update Status</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },

  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  content: { padding: 20, paddingBottom: 40 },
  card: {
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  orderId: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusText: { fontSize: 12, fontWeight: "700" },
  customer: { fontSize: 15, color: TEXT_DARK, marginBottom: 4 },
  phone: { fontSize: 14, color: TEXT_MUTED, marginBottom: 4 },
  eta: { fontSize: 14, color: TEXT_MUTED },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME_COLOR,
    marginBottom: 12,
  },
  mapContainer: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    marginBottom: 20,
  },
  map: { height: 200, width: "100%" },
  actionsContainer: { gap: 12 },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: THEME_COLOR,
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  actionButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});