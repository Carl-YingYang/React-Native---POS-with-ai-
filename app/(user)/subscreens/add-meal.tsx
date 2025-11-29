import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F7F6FB";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_LIGHT = "#666";

const QUICK_ADD_MEALS = [
  { id: "1", name: "Grilled Chicken", calories: 280, protein: "42g", icon: "🍗" },
  { id: "2", name: "Caesar Salad", calories: 220, protein: "8g", icon: "🥗" },
  { id: "3", name: "Burger & Fries", calories: 650, protein: "28g", icon: "🍔" },
  { id: "4", name: "Sushi Roll", calories: 320, protein: "15g", icon: "🍣" },
  { id: "5", name: "Pasta Carbonara", calories: 480, protein: "22g", icon: "🍝" },
  { id: "6", name: "Fruit Smoothie", calories: 180, protein: "5g", icon: "🥤" },
];

export default function AddMealScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMeals = QUICK_ADD_MEALS.filter((meal) =>
    meal.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME_COLOR} />

      <ScrollView style={styles.content}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search-outline" size={20} color={TEXT_LIGHT} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for food..."
            placeholderTextColor={TEXT_LIGHT}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Quick Add Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Add</Text>
          {filteredMeals.map((meal) => (
            <TouchableOpacity
              key={meal.id}
              style={styles.mealCard}
              onPress={() => {
                // TODO: Add meal to tracker
                router.back();
              }}
            >
              <Text style={styles.mealIcon}>{meal.icon}</Text>
              <View style={styles.mealInfo}>
                <Text style={styles.mealName}>{meal.name}</Text>
                <Text style={styles.mealDetails}>
                  {meal.calories} kcal • {meal.protein} protein
                </Text>
              </View>
              <Ionicons name="add-circle" size={28} color={THEME_COLOR} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Manual Entry */}
        <TouchableOpacity
          style={styles.manualButton}
          onPress={() => router.push("/(user)/subscreens/manual-meal-entry")}
        >
          <Ionicons name="create-outline" size={22} color={THEME_COLOR} />
          <Text style={styles.manualText}>Enter Manually</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  content: { flex: 1 },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: TEXT_DARK,
  },
  section: { paddingHorizontal: 20, marginBottom: 24 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: THEME_COLOR,
    marginBottom: 16,
  },
  mealCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  mealIcon: { fontSize: 40, marginRight: 16 },
  mealInfo: { flex: 1 },
  mealName: { fontSize: 16, fontWeight: "600", color: TEXT_DARK },
  mealDetails: { fontSize: 13, color: TEXT_LIGHT, marginTop: 4 },
  manualButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: CARD_BG,
    marginHorizontal: 20,
    marginBottom: 40,
    padding: 16,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: THEME_COLOR,
    borderStyle: "dashed",
  },
  manualText: {
    fontSize: 15,
    fontWeight: "700",
    color: THEME_COLOR,
    marginLeft: 8,
  },
});