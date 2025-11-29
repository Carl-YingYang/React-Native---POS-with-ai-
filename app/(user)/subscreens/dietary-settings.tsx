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

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F7F6FB";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_LIGHT = "#666";

const SETTINGS_OPTIONS = [
  { id: "1", title: "Daily Calorie Goal", value: "2200 kcal", icon: "flame-outline" },
  { id: "2", title: "Protein Goal", value: "150 g", icon: "barbell-outline" },
  { id: "3", title: "Carbs Goal", value: "250 g", icon: "leaf-outline" },
  { id: "4", title: "Fats Goal", value: "70 g", icon: "water-outline" },
  { id: "5", title: "Activity Level", value: "Moderate", icon: "fitness-outline" },
];

export default function DietarySettingsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME_COLOR} />


      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Daily Goals</Text>
          {SETTINGS_OPTIONS.map((option) => (
            <TouchableOpacity key={option.id} style={styles.settingCard}>
              <View style={styles.settingLeft}>
                <Ionicons name={option.icon as any} size={24} color={THEME_COLOR} />
                <View style={styles.settingInfo}>
                  <Text style={styles.settingTitle}>{option.title}</Text>
                  <Text style={styles.settingValue}>{option.value}</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={TEXT_LIGHT} />
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Actions</Text>
          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="refresh-outline" size={22} color={THEME_COLOR} />
            <Text style={styles.actionText}>Reset Weekly Data</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="download-outline" size={22} color={THEME_COLOR} />
            <Text style={styles.actionText}>Export Data</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  content: { flex: 1 },
  section: { padding: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: THEME_COLOR,
    marginBottom: 16,
  },
  settingCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  settingLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
  settingInfo: { marginLeft: 16, flex: 1 },
  settingTitle: { fontSize: 15, fontWeight: "600", color: TEXT_DARK },
  settingValue: { fontSize: 13, color: TEXT_LIGHT, marginTop: 2 },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  actionText: {
    fontSize: 15,
    fontWeight: "600",
    color: TEXT_DARK,
    marginLeft: 16,
  },
});