import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const THEME_COLOR = "#0077B6";
const BG_COLOR = "#F4F8FB";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#2C3E50";
const TEXT_MUTED = "#95A5A6";

const MENU_ITEMS = [
  { id: "1", name: "Grilled Tuna Belly", price: 350, category: "Main", available: true, image: "🐟" },
  { id: "2", name: "Garlic Butter Shrimp", price: 280, category: "Main", available: true, image: "🦐" },
  { id: "3", name: "Caesar Salad", price: 150, category: "Appetizer", available: true, image: "🥗" },
  { id: "4", name: "Mango Float", price: 120, category: "Dessert", available: false, image: "🥭" },
];

export default function MenuEditorScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = MENU_ITEMS.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const MenuItem = ({ item }: any) => (
    <TouchableOpacity style={styles.menuCard}>
      <Text style={styles.menuIcon}>{item.image}</Text>
      <View style={styles.menuInfo}>
        <Text style={styles.menuName}>{item.name}</Text>
        <Text style={styles.menuCategory}>{item.category}</Text>
        <Text style={styles.menuPrice}>₱{item.price}</Text>
      </View>
      <View style={styles.menuActions}>
        <View style={[styles.statusBadge, { backgroundColor: item.available ? "#10B981" : "#EF4444" }]}>
          <Text style={styles.statusText}>{item.available ? "Available" : "Unavailable"}</Text>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Ionicons name="create-outline" size={20} color={THEME_COLOR} />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={18} color={TEXT_MUTED} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search menu items..."
          placeholderTextColor={TEXT_MUTED}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Menu List */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <MenuItem item={item} />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    marginHorizontal: 20,
    marginVertical: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: TEXT_DARK },
  list: { paddingHorizontal: 20, paddingBottom: 20 },
  menuCard: {
    flexDirection: "row",
    backgroundColor: CARD_BG,
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    alignItems: "center",
  },
  menuIcon: { fontSize: 40, marginRight: 15 },
  menuInfo: { flex: 1 },
  menuName: { fontSize: 16, fontWeight: "700", color: TEXT_DARK },
  menuCategory: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  menuPrice: { fontSize: 15, fontWeight: "700", color: THEME_COLOR, marginTop: 4 },
  menuActions: { alignItems: "flex-end" },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  statusText: { fontSize: 10, fontWeight: "700", color: "#fff" },
  editButton: {
    padding: 6,
    backgroundColor: "#F0F0F0",
    borderRadius: 8,
  },
});