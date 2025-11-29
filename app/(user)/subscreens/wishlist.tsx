import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const COLORS = {
  primary: "#4B0082",
  secondary: "#6A0DAD",
  background: "#F7F8FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
  textLight: "#6B7280",
  border: "#E0E0E0",
};

// === TYPE DEFINITIONS ===
type WishlistItem = {
  id: string;
  name: string;
  category: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
};

// === MOCK FOOD WISHLIST DATA ===
const WISHLIST_ITEMS: WishlistItem[] = [
  {
    id: "f1",
    name: "Burger Steak w/ Rice",
    category: "Filipino Meal",
    rating: 4.9,
    deliveryTime: "15-25 min",
    deliveryFee: "₱49",
  },
  {
    id: "f2",
    name: "Pepperoni Pizza",
    category: "Italian",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: "₱59",
  },
  {
    id: "f3",
    name: "Chicken Adobo",
    category: "Filipino Dish",
    rating: 4.7,
    deliveryTime: "20-30 min",
    deliveryFee: "₱39",
  },
  {
    id: "f4",
    name: "Chocolate Sundae",
    category: "Dessert",
    rating: 4.6,
    deliveryTime: "10-20 min",
    deliveryFee: "₱29",
  },
  {
    id: "f5",
    name: "Spaghetti Bolognese",
    category: "Pasta",
    rating: 4.8,
    deliveryTime: "25-35 min",
    deliveryFee: "₱55",
  },
];

// === COMPONENT FOR EACH ITEM ===
const WishlistCard: React.FC<{
  item: WishlistItem;
  onPress: () => void;
  onRemove: () => void;
}> = ({ item, onPress, onRemove }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.iconContainer}>
      <Ionicons name="fast-food-outline" size={28} color={COLORS.primary} />
    </View>

    <View style={styles.itemDetails}>
      <Text style={styles.itemName}>{item.name}</Text>
      <Text style={styles.itemCategory}>{item.category}</Text>
      <View style={styles.metaRow}>
        <Text style={styles.metaText}>⭐ {item.rating}</Text>
        <Text style={styles.metaText}>🕐 {item.deliveryTime}</Text>
        <Text style={styles.metaText}>{item.deliveryFee}</Text>
      </View>
    </View>

    <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
      <Ionicons name="trash-outline" size={20} color="#fff" />
    </TouchableOpacity>
  </TouchableOpacity>
);

// === MAIN SCREEN ===
const WishlistScreen: React.FC = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>

      {/* ===== MAIN CONTENT ===== */}
      {WISHLIST_ITEMS.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons
            name="heart-outline"
            size={80}
            color={COLORS.textLight}
            style={{ marginBottom: 12 }}
          />
          <Text style={styles.emptyText}>Your wishlist is empty</Text>
          <Text style={styles.emptySubText}>
            Save your favorite dishes here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={WISHLIST_ITEMS}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <WishlistCard
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/(user)/restaurant",
                  params: {
                    id: item.id,
                    name: item.name,
                    rating: item.rating.toString(),
                    deliveryTime: item.deliveryTime,
                    deliveryFee: item.deliveryFee,
                  },
                })
              }
              onRemove={() => console.log(`Removed ${item.name}`)}
            />
          )}
        />
      )}
    </View>
  );
};

export default WishlistScreen;

// === STYLES ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  iconContainer: {
    width: 55,
    height: 55,
    borderRadius: 12,
    backgroundColor: "#EEE6F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  itemCategory: {
    fontSize: 13,
    color: COLORS.textLight,
    marginTop: 2,
  },
  metaRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textLight,
  },
  removeButton: {
    backgroundColor: COLORS.primary,
    padding: 8,
    borderRadius: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
  },
  emptySubText: {
    fontSize: 15,
    color: COLORS.textLight,
    marginTop: 4,
  },
});
