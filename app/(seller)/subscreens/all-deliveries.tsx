import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  View
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F7F9FC";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1E1E2C";
const TEXT_MUTED = "#6B7280";

const ALL_COMPLETED = [
  { id: "3", orderId: "#12343", customer: "Pedro Reyes", date: "Oct 15, 2025" },
  { id: "6", orderId: "#12340", customer: "Ana Lopez", date: "Oct 14, 2025" },
  { id: "7", orderId: "#12339", customer: "Carlos Diaz", date: "Oct 13, 2025" },
  { id: "8", orderId: "#12338", customer: "Luna Martinez", date: "Oct 12, 2025" },
];

export default function AllDeliveriesScreen() {
  const router = useRouter();

  const DeliveryItem = ({ item }: any) => (
    <View style={styles.deliveryCard}>
      <View>
        <Text style={styles.orderId}>{item.orderId}</Text>
        <Text style={styles.customer}>{item.customer}</Text>
      </View>
      <Text style={styles.date}>{item.date}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      <FlatList
        data={ALL_COMPLETED}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <DeliveryItem item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  list: { padding: 20 },
  deliveryCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  orderId: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  customer: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  date: { fontSize: 13, color: TEXT_MUTED },
});