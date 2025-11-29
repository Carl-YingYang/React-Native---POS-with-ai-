import { useRouter } from "expo-router";
import React from "react";
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const COLORS = {
  primary: "#4B0082",
  background: "#F7F8FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
  textLight: "#6B7280",
};

const RESTAURANTS = [
  { id: "r1", name: "Jollibee", icon: require("../../../assets/logo/jollibee.png"), category: "Fast Food", rating: 4.8, deliveryTime: "20-30 min", deliveryFee: "₱49" },
  { id: "r2", name: "McDonald's", icon: require("../../../assets/logo/mcdo.png"), category: "Fast Food", rating: 4.7, deliveryTime: "15-25 min", deliveryFee: "₱39" },
  { id: "r3", name: "KFC", icon: require("../../../assets/logo/kfc.png"), category: "Fast Food", rating: 4.6, deliveryTime: "25-35 min", deliveryFee: "₱49" },
  { id: "r4", name: "Pizza Hut", icon: require("../../../assets/logo/pizza.png"), category: "Pizza", rating: 4.5, deliveryTime: "30-40 min", deliveryFee: "₱59" },
  { id: "r5", name: "Shakey's", icon: require("../../../assets/logo/shakeys.png"), category: "Pizza", rating: 4.7, deliveryTime: "25-35 min", deliveryFee: "₱59" },
  { id: "r6", name: "Mang Inasal", icon: require("../../../assets/logo/inasal.png"), category: "Filipino", rating: 4.5, deliveryTime: "15-25 min", deliveryFee: "₱39" },
  { id: "r8", name: "Chowking", icon: require("../../../assets/logo/chowking.png"), category: "Chinese", rating: 4.4, deliveryTime: "20-30 min", deliveryFee: "₱49" },
];

export default function AllRestaurantsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      

      <ScrollView>
        {RESTAURANTS.map((restaurant) => (
          <TouchableOpacity
            key={restaurant.id}
            style={styles.restaurantCard}
            onPress={() =>
              router.push({
                pathname: "/(user)/restaurant",
                params: {
                  id: restaurant.id,
                  name: restaurant.name,
                  rating: restaurant.rating.toString(),
                  deliveryTime: restaurant.deliveryTime,
                  deliveryFee: restaurant.deliveryFee,
                },
              })
            }
          >
            <View style={styles.restaurantIcon}>
              <Image source={restaurant.icon} style={{ width: 60, height: 60, borderRadius: 8 }} resizeMode="contain" />
            </View>
            <View style={styles.restaurantInfo}>
              <Text style={styles.restaurantName}>{restaurant.name}</Text>
              <Text style={styles.restaurantCategory}>{restaurant.category}</Text>
              <View style={styles.restaurantMeta}>
                <Text style={styles.rating}>⭐ {restaurant.rating}</Text>
                <Text style={styles.deliveryTime}>🕐 {restaurant.deliveryTime}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },

  backIcon: { fontSize: 20, color: COLORS.text, fontWeight: "700" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  restaurantCard: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  restaurantIcon: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  restaurantInfo: { flex: 1, justifyContent: "center" },
  restaurantName: { fontSize: 17, fontWeight: "700", color: COLORS.text, marginBottom: 4 },
  restaurantCategory: { fontSize: 13, color: COLORS.textLight, marginBottom: 8 },
  restaurantMeta: { flexDirection: "row", gap: 12 },
  rating: { fontSize: 12, fontWeight: "600", color: COLORS.text },
  deliveryTime: { fontSize: 12, color: COLORS.textLight },
});