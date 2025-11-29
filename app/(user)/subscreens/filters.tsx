import { useRouter } from "expo-router";
import React from "react";
import { ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const COLORS = {
  primary: "#4B0082",
  background: "#F7F8FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
  textLight: "#6B7280",
};

export default function FiltersScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />


      <ScrollView style={styles.content}>
        <Text style={styles.sectionTitle}>Sort By</Text>
        {["Distance", "Rating", "Delivery Time", "Price"].map((item) => (
          <TouchableOpacity key={item} style={styles.filterItem}>
            <Text style={styles.filterText}>{item}</Text>
            <Text style={styles.filterIcon}>→</Text>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Delivery Fee</Text>
        {["Free Delivery", "Under ₱50", "Under ₱100"].map((item) => (
          <TouchableOpacity key={item} style={styles.filterItem}>
            <Text style={styles.filterText}>{item}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  backIcon: { fontSize: 20, color: COLORS.text, fontWeight: "700" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  content: { flex: 1, paddingHorizontal: 20, paddingTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.text, marginBottom: 12 },
  filterItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  filterText: { fontSize: 15, color: COLORS.text },
  filterIcon: { fontSize: 18, color: COLORS.textLight },
});