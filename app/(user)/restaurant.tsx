import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import {
  Alert,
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
import { useCart } from "../../contexts/CartContext"; // ✅ Added import

// === BASE THEME ===
const BASE_COLORS = {
  indigo: "#4B0082",
  background: "#FFFFFF",
  card: "#F5F6FA",
  text: "#000000",
  textLight: "#555555",
  border: "#E0E0E0",
};

// === MENU DATA (✅ PRICE AS NUMBER) ===
const MENU_ITEMS = [
  { id: "1", name: "Chickenjoy", icon: "🍗", description: "Crispy fried chicken", price: 89.0, rating: 4.9, popular: true, category: "Chicken" },
  { id: "2", name: "Jolly Spaghetti", icon: "🍝", description: "Sweet-style spaghetti", price: 65.0, rating: 4.8, category: "Pasta" },
  { id: "3", name: "Burger Steak", icon: "🥩", description: "Beef patties with gravy", price: 85.0, rating: 4.7, category: "Rice Meals" },
  { id: "4", name: "Yumburger", icon: "🍔", description: "Juicy burger with dressing", price: 45.0, rating: 4.6, category: "Burgers" },
  { id: "5", name: "Peach Mango Pie", icon: "🥧", description: "Golden pie dessert", price: 35.0, rating: 4.9, category: "Desserts" },
];

const MENU_CATEGORIES = [
  { id: "c1", name: "All", icon: "🍽️" },
  { id: "c2", name: "Popular", icon: "🔥" },
  { id: "c3", name: "Chicken", icon: "🍗" },
  { id: "c4", name: "Burgers", icon: "🍔" },
  { id: "c5", name: "Desserts", icon: "🍨" },
];

// === RESTAURANT THEMES ===
const RESTAURANT_THEMES: Record<string, { primary: string; secondary: string; logo?: any }> = {
  "Jollibee": { primary: "#E21818", secondary: "#FFC300", logo: require("../../assets/logo/jollibee.png") },
  "McDonald's": { primary: "#DA291C", secondary: "#FFD700", logo: require("../../assets/logo/mcdo.png") },
  "KFC": { primary: "#D70000", secondary: "#1C1C1C", logo: require("../../assets/logo/kfc.png") },
  "Pizza Hut": { primary: "#E21818", secondary: "#000000", logo: require("../../assets/logo/pizza.png") },
  "Chowking": { primary: "#E21818", secondary: "#FFC300", logo: require("../../assets/logo/chowking.png") },
  "Mang Inasal": { primary: "#3DA35D", secondary: "#004B23", logo: require("../../assets/logo/inasal.png") },
  "Shakey's": { primary: "#E21818", secondary: "#1C1C1C", logo: require("../../assets/logo/shakeys.png") },
  "Default": { primary: BASE_COLORS.indigo, secondary: "#6A0DAD" },
};

// === CATEGORY TAB COMPONENT ===
const CategoryTab = ({ name, icon, isSelected, onPress, color }: any) => (
  <TouchableOpacity
    style={[styles.categoryTab, isSelected && { backgroundColor: color }]}
    onPress={onPress}
  >
    <Text style={styles.categoryTabIcon}>{icon}</Text>
    <Text
      style={[
        styles.categoryTabText,
        isSelected && { color: "#fff", fontWeight: "700" },
      ]}
    >
      {name}
    </Text>
  </TouchableOpacity>
);

// === MENU CARD COMPONENT (✅ UPDATED) ===
const MenuItemCard = ({ item, accent, onAddToCart }: any) => (
  <TouchableOpacity style={styles.menuCard}>
    {item.popular && (
      <View style={[styles.popularBadge, { backgroundColor: accent }]}>
        <Text style={styles.popularText}>POPULAR</Text>
      </View>
    )}
    <View style={styles.menuIconContainer}>
      <Text style={styles.menuIcon}>{item.icon}</Text>
    </View>
    <View style={styles.menuInfo}>
      <Text style={styles.menuName}>{item.name}</Text>
      <Text style={styles.menuDescription} numberOfLines={2}>
        {item.description}
      </Text>
      <View style={styles.menuFooter}>
        <Text style={styles.menuPrice}>₱{item.price.toFixed(2)}</Text>
        <TouchableOpacity
          style={[styles.addButton, { backgroundColor: accent }]}
          onPress={() => onAddToCart(item)}
        >
          <Text style={styles.addButtonText}>Add +</Text>
        </TouchableOpacity>
      </View>
    </View>
  </TouchableOpacity>
);

// === MAIN COMPONENT (✅ UPDATED) ===
export default function RestaurantScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const { addToCart } = useCart(); // ✅ Added

  const theme = useMemo(() => {
    const restaurantName = params.name as string;
    return RESTAURANT_THEMES[restaurantName] || RESTAURANT_THEMES.Default;
  }, [params.name]);

  const filteredMenu = MENU_ITEMS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      (selectedCategory === "Popular" && item.popular) ||
      item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // ✅ Add to cart handler
  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      icon: item.icon,
      restaurant: params.name as string,
    });
    Alert.alert("Added! ✅", `${item.name} added to cart`);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={theme.primary} />

      {/* HEADER */}
      <View style={[styles.header, { backgroundColor: theme.primary }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.push("../(user)/home")}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>

        <View style={styles.headerTitleContainer}>
          {theme.logo && (
            <Image
              source={theme.logo}
              style={styles.headerLogo}
              resizeMode="contain"
            />
          )}
          <Text style={styles.headerTitle}>{params.name ?? "Store Menu"}</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Search */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search menu..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#888"
            />
          </View>
        </View>

        {/* Categories */}
        <FlatList
          data={MENU_CATEGORIES}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryTab
              name={item.name}
              icon={item.icon}
              isSelected={selectedCategory === item.name}
              onPress={() => setSelectedCategory(item.name)}
              color={theme.primary}
            />
          )}
          contentContainerStyle={styles.categoriesList}
        />

        {/* Menu Items */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>
            {selectedCategory === "All" ? "All Items" : selectedCategory}
          </Text>

          <FlatList
            data={filteredMenu}
            numColumns={2}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <MenuItemCard
                item={item}
                accent={theme.primary}
                onAddToCart={handleAddToCart} // ✅ Updated
              />
            )}
            columnWrapperStyle={styles.menuRow}
            scrollEnabled={false}
            contentContainerStyle={styles.menuList}
          />
        </View>
      </ScrollView>
    </View>
  );
}

// === STYLES ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BASE_COLORS.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingTop: Platform.OS === "ios" ? 50 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 8,
  },
  backButton: {
    marginRight: 15,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    padding: 10,
    borderRadius: 15,
  },
  backIcon: { fontSize: 20, color: "#fff", fontWeight: "700" },
  headerTitleContainer: { flexDirection: "row", alignItems: "center" },
  headerLogo: {
    width: 60,
    height: 60,
    borderRadius: 15,
    marginRight: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "700" },
  searchContainer: { paddingHorizontal: 20, paddingVertical: 16 },
  searchBar: {
    flexDirection: "row",
    backgroundColor: BASE_COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: BASE_COLORS.border,
    alignItems: "center",
    paddingHorizontal: 10,
  },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, height: 40, fontSize: 15, color: BASE_COLORS.text },
  categoriesList: { paddingHorizontal: 20, paddingBottom: 20 },
  categoryTab: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: BASE_COLORS.card,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: BASE_COLORS.border,
  },
  categoryTabIcon: { fontSize: 14, marginRight: 6 },
  categoryTabText: { fontSize: 13, color: BASE_COLORS.text, fontWeight: "600" },
  menuSection: { paddingHorizontal: 20 },
  menuSectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: BASE_COLORS.text,
    marginBottom: 16,
  },
  menuList: { paddingBottom: 100 },
  menuRow: { justifyContent: "space-between", marginBottom: 16 },
  menuCard: {
    width: "48%",
    backgroundColor: BASE_COLORS.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: BASE_COLORS.border,
    overflow: "hidden",
    elevation: 2,
  },
  popularBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
    zIndex: 2,
  },
  popularText: { color: "#fff", fontSize: 9, fontWeight: "700" },
  menuIconContainer: {
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F6F1FF",
  },
  menuIcon: { fontSize: 50 },
  menuInfo: { padding: 12 },
  menuName: { fontSize: 15, fontWeight: "700", color: BASE_COLORS.text },
  menuDescription: { fontSize: 12, color: BASE_COLORS.textLight, marginTop: 4 },
  menuFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  menuPrice: { fontSize: 15, fontWeight: "700", color: BASE_COLORS.text },
  addButton: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
  addButtonText: { color: "#fff", fontSize: 12, fontWeight: "700" },
});
