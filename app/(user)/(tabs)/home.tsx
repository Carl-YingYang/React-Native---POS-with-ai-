import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// === THEME COLORS (INDIGO THEME) ===
const COLORS = {
  primary: "#4B0082",
  secondary: "#6A0DAD",
  accent: "#7B68EE",
  background: "#F7F8FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
  textLight: "#6B7280",
  border: "#E0E0E0",
};

const SPACING = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };

// === MOCK DATA ===
interface Restaurant {
  id: string;
  name: string;
  icon: any;
  category: string;
  rating: number;
  deliveryTime: string;
  deliveryFee: string;
  promoted?: boolean;
}

interface Deal {
  id: string;
  restaurant: string;
  title: string;
  discount: string;
  icon: string;
  expiresIn: string;
}

const RESTAURANTS: Restaurant[] = [
  {
    id: "r1",
    name: "Jollibee",
    icon: require("../../../assets/logo/jollibee.png"),
    category: "Fast Food",
    rating: 4.8,
    deliveryTime: "20-30 min",
    deliveryFee: "₱49",
    promoted: true,
  },
  {
    id: "r2",
    name: "McDonald's",
    icon: require("../../../assets/logo/mcdo.png"),
    category: "Fast Food",
    rating: 4.7,
    deliveryTime: "15-25 min",
    deliveryFee: "₱39",
    promoted: true,
  },
  {
    id: "r3",
    name: "KFC",
    icon: require("../../../assets/logo/kfc.png"),
    category: "Fast Food",
    rating: 4.6,
    deliveryTime: "25-35 min",
    deliveryFee: "₱49",
  },
  {
    id: "r4",
    name: "Pizza Hut",
    icon: require("../../../assets/logo/pizza.png"),
    category: "Pizza",
    rating: 4.5,
    deliveryTime: "30-40 min",
    deliveryFee: "₱59",
  },
  {
    id: "r5",
    name: "Shakey's",
    icon: require("../../../assets/logo/shakeys.png"),
    category: "Pizza",
    rating: 4.7,
    deliveryTime: "25-35 min",
    deliveryFee: "₱59",
  },
  {
    id: "r6",
    name: "Mang Inasal",
    icon: require("../../../assets/logo/inasal.png"),
    category: "Filipino",
    rating: 4.5,
    deliveryTime: "15-25 min",
    deliveryFee: "₱39",
  },
  {
    id: "r8",
    name: "Chowking",
    icon: require("../../../assets/logo/chowking.png"),
    category: "Chinese",
    rating: 4.4,
    deliveryTime: "20-30 min",
    deliveryFee: "₱49",
  },
];

const BEST_DEALS: Deal[] = [
  {
    id: "d1",
    restaurant: "Jollibee",
    title: "Family Bundle Deal",
    discount: "30% OFF",
    icon: "🍗",
    expiresIn: "2 days",
  },
  {
    id: "d2",
    restaurant: "McDonald's",
    title: "Big Mac Meal",
    discount: "Buy 1 Get 1",
    icon: "🍔",
    expiresIn: "3 days",
  },
  {
    id: "d3",
    restaurant: "Pizza Hut",
    title: "Large Pizza Special",
    discount: "25% OFF",
    icon: "🍕",
    expiresIn: "5 days",
  },
  {
    id: "d4",
    restaurant: "KFC",
    title: "Bucket Meal",
    discount: "₱100 OFF",
    icon: "🍗",
    expiresIn: "1 day",
  },
];

const CATEGORIES = [
  { id: "cat1", name: "All", icon: "🍽️" },
  { id: "cat2", name: "Fast Food", icon: "🍔" },
  { id: "cat3", name: "Pizza", icon: "🍕" },
  { id: "cat4", name: "Filipino", icon: "🍗" },
  { id: "cat5", name: "Chinese", icon: "🍜" },
];

// === COMPONENTS ===
const RestaurantCard = ({
  item,
  onPress,
}: {
  item: Restaurant;
  onPress: () => void;
}) => (
  <TouchableOpacity style={styles.restaurantCard} onPress={onPress}>
    {item.promoted && (
      <View style={styles.promotedBadge}>
        <Text style={styles.promotedText}>FEATURED</Text>
      </View>
    )}
    <View style={styles.restaurantIcon}>
      <Image
        source={item.icon}
        style={{ width: 60, height: 60, borderRadius: 8 }}
        resizeMode="contain"
      />
    </View>
    <View style={styles.restaurantInfo}>
      <Text style={styles.restaurantName}>{item.name}</Text>
      <Text style={styles.restaurantCategory}>{item.category}</Text>
      <View style={styles.restaurantMeta}>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingStar}>⭐</Text>
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
        <Text style={styles.deliveryTime}>🕐 {item.deliveryTime}</Text>
      </View>
    </View>
  </TouchableOpacity>
);

const DealCard = ({ item, router }: { item: Deal; router: any }) => (
  <TouchableOpacity
    style={styles.dealCard}
    onPress={() => router.push("/(user)/subscreens/order-tracking")}
  >
    <View style={styles.dealHeader}>
      <Text style={styles.dealIcon}>{item.icon}</Text>
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>{item.discount}</Text>
      </View>
    </View>
    <Text style={styles.dealRestaurant}>{item.restaurant}</Text>
    <Text style={styles.dealTitle}>{item.title}</Text>
    <View style={styles.dealFooter}>
      <Text style={styles.expiresText}>⏰ {item.expiresIn}</Text>
      <Text style={styles.orderNowText}>Order Now →</Text>
    </View>
  </TouchableOpacity>
);

const CategoryChip = ({
  name,
  icon,
  isSelected,
  onPress,
}: {
  name: string;
  icon: string;
  isSelected: boolean;
  onPress: () => void;
}) => (
  <TouchableOpacity
    style={[styles.categoryChip, isSelected && styles.categoryChipSelected]}
    onPress={onPress}
  >
    <Text style={styles.categoryIcon}>{icon}</Text>
    <Text style={[styles.categoryText, isSelected && styles.categoryTextSelected]}>
      {name}
    </Text>
  </TouchableOpacity>
);

// === MAIN SCREEN ===
export default function UserHomeScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const router = useRouter();

  const filteredRestaurants = RESTAURANTS.filter((restaurant) => {
    const matchesSearch = restaurant.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || restaurant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRestaurantPress = (restaurant: Restaurant) => {
    router.push({
      pathname: "/(user)/restaurant",
      params: {
        id: restaurant.id,
        name: restaurant.name,
        rating: restaurant.rating.toString(),
        deliveryTime: restaurant.deliveryTime,
        deliveryFee: restaurant.deliveryFee,
      },
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: 20 }]}>
        <View>
          <Text style={styles.greeting}>Good day! 👋</Text>
          <Text style={styles.headerTitle}>What are you craving?</Text>
        </View>
        <TouchableOpacity
          style={styles.notificationBtn}
          onPress={() => router.push("/(user)/subscreens/notifications")}
        >
          <Ionicons name="notifications-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 🔍 Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons
              name="search-outline"
              size={18}
              color={COLORS.textLight}
              style={{ marginRight: 8 }}
            />
            <TextInput
              style={styles.searchInput}
              placeholder="Search restaurants or food..."
              placeholderTextColor={COLORS.textLight}
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>
          <TouchableOpacity
            style={styles.filterBtn}
            onPress={() => router.push("/(user)/subscreens/filters")}
          >
            <Ionicons name="options-outline" size={22} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* ⚡ Shortcuts (Cleaned & Divided) */}
        <View style={styles.shortcutsContainer}>
          {[
            { icon: "cart-outline", label: "Cart", route: "/(user)/subscreens/cart" },
            {
              icon: "heart-outline",
              label: "Favorites",
              route: "/(user)/subscreens/favorites",
            },
            {
              icon: "time-outline",
              label: "Orders",
              route: "/(user)/subscreens/order-history",
            },
            {
              icon: "restaurant-outline",
              label: "All",
              route: "/(user)/subscreens/all-restaurants",
            },
          ].map((shortcut, index, arr) => (
            <React.Fragment key={index}>
              <TouchableOpacity
                style={styles.shortcutButton}
                onPress={() => router.push(shortcut.route as any)}
              >
                <Ionicons name={shortcut.icon as any} size={22} color={COLORS.primary} />
                <Text style={styles.shortcutText}>{shortcut.label}</Text>
              </TouchableOpacity>
              {index < arr.length - 1 && <View style={styles.divider} />}
            </React.Fragment>
          ))}
        </View>

        {/* 💸 Best Deals */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Best Deals This Week 🔥</Text>
            <TouchableOpacity onPress={() => router.push("/(user)/subscreens/deals")}>
              <Ionicons
                name="arrow-forward-circle-outline"
                size={24}
                color={COLORS.primary}
              />
            </TouchableOpacity>
          </View>
          <FlatList
            data={BEST_DEALS}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <DealCard item={item} router={router} />}
            contentContainerStyle={styles.dealsList}
          />
        </View>

        {/* 🍱 Categories - MOVED HERE */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { paddingLeft: 20 }]}>Categories</Text>
          <FlatList
            data={CATEGORIES}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <CategoryChip
                name={item.name}
                icon={item.icon}
                isSelected={selectedCategory === item.name}
                onPress={() => setSelectedCategory(item.name)}
              />
            )}
            contentContainerStyle={styles.categoriesList}
          />
        </View>

        {/* 🍔 Popular Restaurants - NOW AFTER CATEGORIES */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {selectedCategory === "All" ? "Popular Restaurants" : selectedCategory}
            </Text>
          </View>
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              item={restaurant}
              onPress={() => handleRestaurantPress(restaurant)}
            />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

// === STYLES ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
    paddingTop: Platform.OS === "ios" ? 50 : SPACING.xl,
    paddingBottom: SPACING.l,
  },
  greeting: { fontSize: 14, color: COLORS.textLight, marginBottom: 4 },
  headerTitle: { fontSize: 24, fontWeight: "800", color: COLORS.text },
  notificationBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.card,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchContainer: {
    flexDirection: "row",
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.xl,
    gap: SPACING.m,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    paddingHorizontal: SPACING.l,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: { flex: 1, height: 48, fontSize: 15, color: COLORS.text },
  filterBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  // === Shortcuts (with dividers) ===
  shortcutsContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: SPACING.l,
    marginBottom: SPACING.xl,
  },
  shortcutButton: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingVertical: 12,
    width: 70,
    height: 70,
    borderWidth: 0.5,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: "#E5E7EB",
  },
  shortcutText: {
    fontSize: 11,
    color: COLORS.text,
    fontWeight: "600",
    marginTop: 4,
  },

  section: { marginBottom: SPACING.xl },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.xl,
    marginBottom: SPACING.l,
  },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  categoriesList: { paddingHorizontal: SPACING.xl, gap: SPACING.m },
  // Category chip styles updated for smaller size
  categoryChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12, // CHANGED from SPACING.l (16)
    paddingVertical: 8, // CHANGED from SPACING.m (12)
    borderRadius: 20,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  categoryChipSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryIcon: { fontSize: 16, marginRight: SPACING.s }, // CHANGED from 18
  categoryText: { fontSize: 13, fontWeight: "600", color: COLORS.text }, // CHANGED from 14
  categoryTextSelected: { color: COLORS.background },
  dealsList: { paddingHorizontal: SPACING.xl, gap: SPACING.l },
  dealCard: {
    width: 180,
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: SPACING.l,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  dealHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: SPACING.m,
  },
  dealIcon: { fontSize: 32 },
  discountBadge: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: SPACING.s,
    paddingVertical: 4,
    borderRadius: 6,
  },
  discountText: { fontSize: 11, fontWeight: "800", color: COLORS.background },
  dealRestaurant: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.textLight,
    marginBottom: 2,
  },
  dealTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.text,
    marginBottom: SPACING.m,
  },
  dealFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  expiresText: { fontSize: 11, color: COLORS.textLight },
  orderNowText: { fontSize: 13, fontWeight: "700", color: COLORS.primary },
  restaurantCard: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.xl,
    marginBottom: SPACING.l,
    borderRadius: 16,
    padding: SPACING.l,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  promotedBadge: {
    position: "absolute",
    top: SPACING.s,
    right: SPACING.s,
    backgroundColor: COLORS.secondary,
    paddingHorizontal: SPACING.s,
    paddingVertical: 4,
    borderRadius: 6,
    zIndex: 1,
  },
  promotedText: { fontSize: 9, fontWeight: "800", color: COLORS.background },
  restaurantIcon: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.l,
  },
  restaurantInfo: { flex: 1, justifyContent: "center" },
  restaurantName: { fontSize: 17, fontWeight: "700", color: COLORS.text, marginBottom: 4 },
  restaurantCategory: { fontSize: 13, color: COLORS.textLight, marginBottom: SPACING.s },
  restaurantMeta: { flexDirection: "row", alignItems: "center", gap: SPACING.m },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    paddingHorizontal: SPACING.s,
    paddingVertical: 4,
    borderRadius: 6,
  },
  ratingStar: { fontSize: 12, marginRight: 4 },
  ratingText: { fontSize: 12, fontWeight: "600", color: COLORS.text },
  deliveryTime: { fontSize: 12, color: COLORS.textLight },
});