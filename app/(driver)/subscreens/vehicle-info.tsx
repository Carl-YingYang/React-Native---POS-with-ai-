import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F9F9F9";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_MUTED = "#666";

export default function VehicleInfoScreen() {
  const router = useRouter();
  const [vehicleType, setVehicleType] = useState("Motorcycle");
  const [plateNumber, setPlateNumber] = useState("ABC-1234");
  const [model, setModel] = useState("Honda TMX 155");
  const [color, setColor] = useState("Red");

  const handleSave = () => {
    Alert.alert("Success", "Vehicle information updated!", [
      { text: "OK", onPress: () => router.push("../../(driver)/profile") },
    ]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Vehicle Icon */}
        <View style={styles.iconContainer}>
          <Ionicons name="bicycle" size={80} color={THEME_COLOR} />
        </View>

        {/* Form */}
        <Text style={styles.label}>Vehicle Type</Text>
        <TextInput
          style={styles.input}
          value={vehicleType}
          onChangeText={setVehicleType}
          placeholder="e.g. Motorcycle"
          placeholderTextColor={TEXT_MUTED}
        />

        <Text style={styles.label}>Plate Number</Text>
        <TextInput
          style={styles.input}
          value={plateNumber}
          onChangeText={setPlateNumber}
          placeholder="e.g. ABC-1234"
          placeholderTextColor={TEXT_MUTED}
        />

        <Text style={styles.label}>Model</Text>
        <TextInput
          style={styles.input}
          value={model}
          onChangeText={setModel}
          placeholder="e.g. Honda TMX 155"
          placeholderTextColor={TEXT_MUTED}
        />

        <Text style={styles.label}>Color</Text>
        <TextInput
          style={styles.input}
          value={color}
          onChangeText={setColor}
          placeholder="e.g. Red"
          placeholderTextColor={TEXT_MUTED}
        />

        {/* Save Button */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  content: { padding: 20, paddingBottom: 40 },
  iconContainer: {
    alignItems: "center",
    marginBottom: 30,
    backgroundColor: CARD_BG,
    padding: 30,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 3,
  },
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
  saveButton: {
    backgroundColor: THEME_COLOR,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  saveButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});