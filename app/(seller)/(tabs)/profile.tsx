// app/(seller)/profile.tsx
import { useAuth } from "@/contexts/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#1A4D2E"; // Mang Inasal Green
const ACCENT_COLOR = "#FFD93D"; // Mang Inasal Yellow

export default function SellerProfileScreen() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        onPress: () => {
          logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const ActionItem = ({
    iconName,
    text,
    onPress,
  }: {
    iconName: keyof typeof Ionicons.glyphMap;
    text: string;
    onPress: () => void;
  }) => (
    <TouchableOpacity style={styles.actionItem} onPress={onPress}>
      <Ionicons name={iconName} size={22} color={THEME_COLOR} style={styles.actionIcon} />
      <Text style={styles.actionText}>{text}</Text>
      <Ionicons name="chevron-forward-outline" size={18} color="#aaa" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.topBackground} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* ===== Profile Card ===== */}
          <View style={styles.profileCard}>
            <View style={styles.avatarBorderOuter}>
              <View style={styles.avatarBorderInner}>
                <Image
                  source={{ uri: "https://via.placeholder.com/100" }}
                  style={styles.avatar}
                />
              </View>
            </View>

            <Text style={styles.name}>{user?.name || "Mang Inasal Store"}</Text>
            <Text style={styles.email}>store@email.com</Text>
            <Text style={styles.location}>Manila, Philippines</Text>
          </View>

          {/* ===== Stats Card ===== */}
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Ionicons name="cube-outline" size={24} color={THEME_COLOR} />
              <Text style={styles.statValue}>120</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.statItem}>
              <Ionicons name="pricetag-outline" size={24} color={THEME_COLOR} />
              <Text style={styles.statValue}>45</Text>
              <Text style={styles.statLabel}>Products</Text>
            </View>
            <View style={styles.separator} />
            <View style={styles.statItem}>
              <Ionicons name="cash-outline" size={24} color={THEME_COLOR} />
              <Text style={styles.statValue}>₱85k</Text>
              <Text style={styles.statLabel}>Revenue</Text>
            </View>
          </View>

          {/* ===== Quick Actions ===== */}
          <View style={styles.actionsGroup}>
            <Text style={styles.groupTitle}>Quick Actions</Text>
            <ActionItem
              iconName="pencil-outline"
              text="Edit Profile"
              onPress={() => router.push("/(seller)/subscreens/edit-profile")}
            />
            <View style={styles.itemSeparator} />
            <ActionItem
              iconName="cart-outline"
              text="Manage Products"
              onPress={() => router.push("/(seller)/subscreens/menu-editor")}
            />
            <View style={styles.itemSeparator} />
            <ActionItem
              iconName="document-text-outline"
              text="View Orders"
              onPress={() => router.push("/(seller)/subscreens/order-management")}
            />
            <View style={styles.itemSeparator} />
            <ActionItem
              iconName="settings-outline"
              text="Settings"
              onPress={() => router.push("/(seller)/subscreens/store-settings")}
            />
            <View style={styles.itemSeparator} />
            <ActionItem
              iconName="mail-outline"
              text="Change Email Address"
              onPress={() => router.push("/change-email")}
            />
          </View>
        </ScrollView>

        {/* ===== Logout Button ===== */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ===== STYLES =====
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F4F5F2",
    paddingTop: 10,
  },
  container: {
    flex: 1,
    backgroundColor: "#F4F5F2",
  },
  topBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 180,
    backgroundColor: THEME_COLOR,
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 70,
    paddingBottom: 130,
  },
  profileCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    paddingTop: 60,
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  avatarBorderOuter: {
    position: "absolute",
    top: -55,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: ACCENT_COLOR,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarBorderInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 3,
    borderColor: THEME_COLOR,
  },
  name: { fontSize: 22, fontWeight: "700", color: "#222", marginTop: 10 },
  email: { fontSize: 15, color: "#666", marginTop: 3 },
  location: { fontSize: 13, color: ACCENT_COLOR, marginTop: 4, marginBottom: 10 },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  statItem: {
    flex: 1,
    paddingVertical: 15,
    alignItems: "center",
  },
  statValue: {
    fontSize: 17,
    fontWeight: "600",
    marginTop: 6,
    color: THEME_COLOR,
  },
  statLabel: { fontSize: 12, color: "#666" },
  separator: {
    width: 1,
    height: "60%",
    backgroundColor: "#eee",
    alignSelf: "center",
  },
  actionsGroup: {
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginBottom: 25,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  groupTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: THEME_COLOR,
    paddingVertical: 10,
    paddingLeft: 5,
  },
  actionItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
  },
  actionIcon: { width: 30, textAlign: "center" },
  actionText: {
    fontSize: 16,
    marginLeft: 10,
    color: "#222",
    flex: 1,
  },
  itemSeparator: {
    height: 1,
    backgroundColor: "#f5f5f5",
    marginLeft: 45,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF4141",
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 28,
    alignSelf: "center",
    position: "absolute",
    bottom: 30,
    elevation: 10,
    shadowColor: "#FF4141",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
});
