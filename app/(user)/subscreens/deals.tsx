import { useRouter } from "expo-router";
import React from "react";
import { FlatList, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const COLORS = {
  primary: "#4B0082",
  secondary: "#6A0DAD",
  background: "#F7F8FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
  textLight: "#6B7280",
};

const ALL_DEALS = [
  { id: "d1", restaurant: "Jollibee", title: "Family Bundle Deal", discount: "30% OFF", icon: "🍗", expiresIn: "2 days" },
  { id: "d2", restaurant: "McDonald's", title: "Big Mac Meal", discount: "Buy 1 Get 1", icon: "🍔", expiresIn: "3 days" },
  { id: "d3", restaurant: "Pizza Hut", title: "Large Pizza Special", discount: "25% OFF", icon: "🍕", expiresIn: "5 days" },
  { id: "d4", restaurant: "KFC", title: "Bucket Meal", discount: "₱100 OFF", icon: "🍗", expiresIn: "1 day" },
  { id: "d5", restaurant: "Shakey's", title: "Party Size Deal", discount: "20% OFF", icon: "🍕", expiresIn: "4 days" },
  { id: "d6", restaurant: "Mang Inasal", title: "Unlimited Rice Promo", discount: "₱50 OFF", icon: "🍗", expiresIn: "6 days" },
];

export default function DealsScreen() {
  const router = useRouter();

  const DealCard = ({ item }: any) => (
    <TouchableOpacity style={styles.dealCard}>
      <View style={styles.dealHeader}>
        <Text style={styles.dealIcon}>{item.icon}</Text>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{item.discount}</Text>
        </View>
      </View>
      <Text style={styles.dealRestaurant}>{item.restaurant}</Text>
      <Text style={styles.dealTitle}>{item.title}</Text>
      <View style={styles.dealFooter}>
        <Text style={styles.expiresText}>⏰ Expires in {item.expiresIn}</Text>
        <Text style={styles.orderNowText}>Order →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <FlatList
        data={ALL_DEALS}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <DealCard item={item} />}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  backIcon: { fontSize: 20, color: COLORS.text, fontWeight: "700" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  list: { padding: 16 },
  row: { justifyContent: "space-between", marginBottom: 16 },
  dealCard: {
    width: "48%",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  dealHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  dealIcon: { fontSize: 40 },
  discountBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: { fontSize: 11, fontWeight: "800", color: "#fff" },
  dealRestaurant: { fontSize: 12, fontWeight: "600", color: COLORS.textLight, marginBottom: 2 },
  dealTitle: { fontSize: 15, fontWeight: "700", color: COLORS.text, marginBottom: 12 },
  dealFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  expiresText: { fontSize: 11, color: COLORS.textLight },
  orderNowText: { fontSize: 13, fontWeight: "700", color: COLORS.primary },
});