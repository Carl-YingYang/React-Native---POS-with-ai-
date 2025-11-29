import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const COLORS = {
  primary: "#4B0082", // theme purple
  background: "#F7F9FC",
  card: "#FFFFFF",
  textDark: "#1E1E2F",
  textMuted: "#6B7280",
  danger: "#EF4444",
};

export default function CancelOrderScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Confirmation Card */}
      <View style={styles.card}>
        <Ionicons name="alert-circle-outline" size={90} color={COLORS.danger} />
        <Text style={styles.title}>Cancel Order?</Text>
        <Text style={styles.message}>
          Are you sure you want to cancel this order?{"\n"}
          This action cannot be undone.
        </Text>

        {/* Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.cancelButton]}
            onPress={() => router.replace("../../(user)/delivery")}
          >
            <Ionicons name="close-circle-outline" size={18} color="#fff" />
            <Text style={styles.cancelButtonText}>Yes, Cancel Order</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.backButton]}
            onPress={() => router.replace("../../(user)/delivery")}
            >
            <Ionicons name="arrow-back-outline" size={18} color={COLORS.primary} />
            <Text style={styles.backButtonText}>Go Back</Text>
            </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: "center",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.textDark,
    marginTop: 20,
    marginBottom: 12,
  },
  message: {
    fontSize: 15,
    color: COLORS.textMuted,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  buttonContainer: {
    width: "100%",
    gap: 14,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
  },
  cancelButton: {
    backgroundColor: COLORS.danger,
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  backButton: {
    backgroundColor: "#F0ECFF",
    borderWidth: 1,
    borderColor: "#E0D4FF",
  },
  backButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: "600",
  },
});
