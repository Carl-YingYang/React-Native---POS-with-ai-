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

const RESERVATIONS = [
  { id: "1", name: "Juan Dela Cruz", guests: 4, time: "7:00 PM", date: "Today", status: "Confirmed" },
  { id: "2", name: "Maria Santos", guests: 2, time: "8:30 PM", date: "Today", status: "Pending" },
  { id: "3", name: "Pedro Reyes", guests: 6, time: "6:00 PM", date: "Tomorrow", status: "Confirmed" },
];

export default function ReservationsScreen() {
  const router = useRouter();

  const ReservationCard = ({ item }: any) => (
    <View style={styles.reservationCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.guestName}>{item.name}</Text>
          <Text style={styles.guestInfo}>
            {item.guests} guests • {item.time} • {item.date}
          </Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: item.status === "Confirmed" ? "#10B981" : "#F59E0B" },
          ]}
        >
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.cardActions}>
        <TouchableOpacity style={styles.actionButton}>
          <Ionicons name="call-outline" size={18} color={THEME_COLOR} />
          <Text style={styles.actionText}>Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionButton, { backgroundColor: "#EF4444" }]}>
          <Ionicons name="close-outline" size={18} color="#fff" />
          <Text style={[styles.actionText, { color: "#fff" }]}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Upcoming Reservations</Text>
        {RESERVATIONS.map((item) => (
          <ReservationCard key={item.id} item={item} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  content: { padding: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: TEXT_DARK, marginBottom: 15 },
  reservationCard: {
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  guestName: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  guestInfo: { fontSize: 13, color: TEXT_MUTED, marginTop: 4 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: { fontSize: 11, fontWeight: "700", color: "#fff" },
  cardActions: { flexDirection: "row", gap: 10 },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0F0F0",
    padding: 10,
    borderRadius: 8,
    gap: 6,
  },
  actionText: { fontSize: 13, fontWeight: "600", color: TEXT_DARK },
});