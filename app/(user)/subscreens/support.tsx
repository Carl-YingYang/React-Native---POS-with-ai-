import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Linking, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const COLORS = {
  primary: "#4B0082",
  secondary: "#7A1CAC",
  background: "#F3F4F8",
  card: "#FFFFFF",
  text: "#1E1E2F",
  textLight: "#6B7280",
  border: "#E0E0E0",
  shadow: "rgba(0, 0, 0, 0.08)",
};

const SupportScreen: React.FC = () => {
  const router = useRouter();

  // mock chat support
  const handleChatSupport = () => {
    alert("AI Chat Support (mockup only) coming soon 🤖💬");
  }

  // open email app
  const handleEmailPress = () => {
    Linking.openURL("mailto:support@foodieapp.com?subject=Support Request");
  };

  // open phone dialer
  const handleCallPress = () => {
    Linking.openURL("tel:+639123456789");
  };

  return (
    <View style={styles.container}>
      {/* ===== MAIN CONTENT ===== */}
      <View style={styles.content}>
        <View style={styles.iconWrapper}>
          <Ionicons name="help-circle-outline" size={90} color={COLORS.primary} />
        </View>

        <Text style={styles.title}>Need Help?</Text>
        <Text style={styles.subtitle}>
          Choose how you'd like to reach our support team.
        </Text>

        {/* ===== AI CHAT SUPPORT ===== */}
        <TouchableOpacity
          style={[styles.chatButton, { backgroundColor: COLORS.secondary }]}
          onPress={handleChatSupport}
          activeOpacity={0.9}
        >
          <Ionicons name="chatbubbles-outline" size={22} color="#fff" />
          <Text style={styles.chatText}>Chat with AI Support</Text>
        </TouchableOpacity>

        {/* ===== CONTACT OPTIONS ===== */}
        <View style={styles.cardContainer}>
          <TouchableOpacity style={styles.contactButton} onPress={handleEmailPress}>
            <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
            <Text style={styles.contactLabel}>Email Us</Text>
            <Text style={styles.contactDetail}>support@foodieapp.com</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.contactButton} onPress={handleCallPress}>
            <Ionicons name="call-outline" size={20} color={COLORS.primary} />
            <Text style={styles.contactLabel}>Call Us</Text>
            <Text style={styles.contactDetail}>+63 912 345 6789</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default SupportScreen;

// === STYLES ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  appBarTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
  backButton: {
    padding: 6,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25,
  },
  iconWrapper: {
    backgroundColor: "#EFE8FF",
    padding: 25,
    borderRadius: 50,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textLight,
    textAlign: "center",
    marginTop: 8,
    marginBottom: 35,
    lineHeight: 22,
    maxWidth: 260,
  },
  chatButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 30,
  },
  chatText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
    marginLeft: 10,
  },
  cardContainer: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    width: "100%",
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  contactButton: {
    alignItems: "center",
    marginVertical: 8,
  },
  contactLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
    marginTop: 8,
  },
  contactDetail: {
    fontSize: 14,
    color: COLORS.textLight,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
});
