import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  View
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F9F9F9";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_MUTED = "#666";

export default function DriverSettingsScreen() {
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Status */}
        <Text style={styles.sectionTitle}>Driver Status</Text>
        <View style={styles.settingCard}>
          <View style={styles.settingLeft}>
            <Ionicons name="bicycle-outline" size={22} color={THEME_COLOR} />
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Online Status</Text>
              <Text style={styles.settingSubtitle}>
                {isOnline ? "Available for deliveries" : "Offline"}
              </Text>
            </View>
          </View>
          <Switch
            value={isOnline}
            onValueChange={setIsOnline}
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
              <Text style={styles.settingSubtitle}>Get notified of new deliveries</Text>
            </View>
          </View>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{ false: "#E0E0E0", true: THEME_COLOR }}
            thumbColor="#fff"
          />
        </View>

        <View style={styles.settingCard}>
          <View style={styles.settingLeft}>
            <Ionicons name="volume-high-outline" size={22} color={THEME_COLOR} />
            <View style={styles.settingInfo}>
              <Text style={styles.settingTitle}>Sound Alerts</Text>
              <Text style={styles.settingSubtitle}>Enable delivery sound alerts</Text>
            </View>
          </View>
          <Switch
            value={soundEnabled}
            onValueChange={setSoundEnabled}
            trackColor={{ false: "#E0E0E0", true: THEME_COLOR }}
            thumbColor="#fff"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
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
    elevation: 2,
  },
  settingLeft: { flexDirection: "row", alignItems: "center", flex: 1 },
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
    elevation: 2,
  },
  menuInfo: { flex: 1, marginLeft: 12 },
  menuTitle: { fontSize: 15, fontWeight: "600", color: TEXT_DARK },
});