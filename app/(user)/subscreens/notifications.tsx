import { useRouter } from "expo-router";
import React from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";

const COLORS = {
  primary: "#4B0082",
  background: "#F7F8FC",
  card: "#FFFFFF",
  text: "#1E1E2F",
};

export default function NotificationsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />


      <View style={styles.content}>
        <Text style={styles.emptyIcon}>🔔</Text>
        <Text style={styles.emptyTitle}>No Notifications Yet</Text>
        <Text style={styles.emptyText}>We'll notify you when something arrives!</Text>
      </View>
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
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyIcon: { fontSize: 80, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: "700", color: COLORS.text, marginBottom: 8 },
  emptyText: { fontSize: 14, color: "#6B7280", textAlign: "center" },
});
