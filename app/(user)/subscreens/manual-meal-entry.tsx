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

export default function ManualMealEntryScreen() {
  const router = useRouter();
  const [mealName, setMealName] = useState("");
  const [calories, setCalories] = useState("");
  const [protein, setProtein] = useState("");
  const [carbs, setCarbs] = useState("");
  const [fats, setFats] = useState("");

  const handleSave = () => {
    // TODO: Save meal data
    router.back();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={THEME_COLOR} />

      <ScrollView style={styles.content}>
        <View style={styles.form}>
          <Text style={styles.label}>Meal Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Chicken Salad"
            placeholderTextColor={TEXT_LIGHT}
            value={mealName}
            onChangeText={setMealName}
          />

          <Text style={styles.label}>Calories (kcal)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 350"
            placeholderTextColor={TEXT_LIGHT}
            keyboardType="numeric"
            value={calories}
            onChangeText={setCalories}
          />

          <Text style={styles.sectionTitle}>Macronutrients (Optional)</Text>

          <Text style={styles.label}>Protein (g)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 42"
            placeholderTextColor={TEXT_LIGHT}
            keyboardType="numeric"
            value={protein}
            onChangeText={setProtein}
          />

          <Text style={styles.label}>Carbs (g)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 35"
            placeholderTextColor={TEXT_LIGHT}
            keyboardType="numeric"
            value={carbs}
            onChangeText={setCarbs}
          />

          <Text style={styles.label}>Fats (g)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 12"
            placeholderTextColor={TEXT_LIGHT}
            keyboardType="numeric"
            value={fats}
            onChangeText={setFats}
          />
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Meal</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { color: "#fff", fontSize: 18, fontWeight: "700" },
  content: { flex: 1 },
  form: { padding: 20 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: TEXT_DARK,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: CARD_BG,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontSize: 15,
    color: TEXT_DARK,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME_COLOR,
    marginTop: 24,
    marginBottom: 8,
  },
  saveButton: {
    backgroundColor: THEME_COLOR,
    marginHorizontal: 20,
    marginBottom: 40,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});