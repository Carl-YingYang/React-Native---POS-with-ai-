import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F9F9F9";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_MUTED = "#666";

export default function StoreSettingsScreen() {
  const router = useRouter();
  const [isStoreOpen, setIsStoreOpen] = useState(true);
  const [acceptOrders, setAcceptOrders] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Store Status */}
        <Text style={styles.sectionTitle}>Store Status</Text>
        <View style={styles.settingCard}>
          <View style={styles.settingLeft}>
            <Ionicons name="storefront-outline" size={22} color={THEME_COLOR} />
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Store is Open</Text>
              <Text style={styles.settingSubtitle}>
                {isStoreOpen ? "Accepting orders" : "Temporarily closed"}
              </Text>
            </View>
          </View>
          <Switch
            value={isStoreOpen}
            onValueChange={setIsStoreOpen}
            trackColor={{ false: "#E0E0E0", true: THEME_COLOR }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.settingCard}>
          <View style={styles.settingLeft}>
            <Ionicons name="cart-outline" size={22} color={THEME_COLOR} />
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Accept New Orders</Text>
              <Text style={styles.settingSubtitle}>
                {acceptOrders ? "Currently accepting" : "Paused"}
              </Text>
            </View>
          </View>
          <Switch
            value={acceptOrders}
            onValueChange={setAcceptOrders}
            trackColor={{ false: "#E0E0E0", true: THEME_COLOR }}
            thumbColor="#fff"
          />
        </View>

        {/* Notifications */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.settingCard}>
          <View style={styles.settingLeft}>
            <Ionicons name="notifications-outline" size={22} color={THEME_COLOR} />
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Push Notifications</Text>
              <Text style={styles.settingSubtitle}>Get notified of new orders</Text>
            </View>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#E0E0E0", true: THEME_COLOR }}
            thumbColor="#fff"
          />
        </View>

        {/* Business Hours */}
        <Text style={styles.sectionTitle}>Business Hours</Text>
        <TouchableOpacity style={styles.menuCard}>
          <Ionicons name="time-outline" size={22} color={THEME_COLOR} />
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Operating Hours</Text>
            <Text style={styles.menuSubtitle}>Mon-Sun: 10:00 AM - 10:00 PM</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={TEXT_MUTED} />
        </TouchableOpacity>

        {/* Payment Methods */}
        <Text style={styles.sectionTitle}>Payment Methods</Text>
        <TouchableOpacity style={styles.menuCard}>
          <Ionicons name="card-outline" size={22} color={THEME_COLOR} />
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Accepted Payments</Text>
            <Text style={styles.menuSubtitle}>Cash, GCash, Card</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={TEXT_MUTED} />
        </TouchableOpacity>

        {/* Other Settings */}
        <Text style={styles.sectionTitle}>Other</Text>
        <TouchableOpacity style={styles.menuCard}>
          <Ionicons name="shield-checkmark-outline" size={22} color={THEME_COLOR} />
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Privacy Policy</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={TEXT_MUTED} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuCard}>
          <Ionicons name="help-circle-outline" size={22} color={THEME_COLOR} />
          <View style={styles.menuInfo}>
            <Text style={styles.menuTitle}>Help & Support</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color={TEXT_MUTED} />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  content: { padding: 20, paddingBottom: 40 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: THEME_COLOR,
    marginTop: 20,
    marginBottom: 12,
  },
  settingCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  settingLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  settingInfo: { marginLeft: 12, flex: 1 },
  settingTitle: { fontSize: 15, fontWeight: "600", color: TEXT_DARK },
  settingSubtitle: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
  menuCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: CARD_BG,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  menuInfo: { flex: 1, marginLeft: 12 },
  menuTitle: { fontSize: 15, fontWeight: "600", color: TEXT_DARK },
  menuSubtitle: { fontSize: 13, color: TEXT_MUTED, marginTop: 2 },
});