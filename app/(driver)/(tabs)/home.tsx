import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { JSX } from "react";
import {
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

// ✅ Import your contexts (WALANG GINALAW DITO)
import { useAuth } from "@/contexts/AuthContext";
import { useBalance } from "@/contexts/BalanceContext";

// --- UPDATED THEME (Clean & Modern based on reference) ---
const COLORS = {
  primary: "#4B0082",   // Indigo
  background: "#F9FAFC", // Very light gray/white
  card: "#FFFFFF",
  text: "#111827",       // Almost black
  secondaryText: "#6B7280",
  border: "#E5E7EB",
  accentLight: "#F3E8FF", // Light purple for backgrounds
  success: "#10B981",
};

const SPACING = { s: 8, m: 12, l: 16, xl: 24 };
const RADIUS = 16;

export default function DriverHomeScreen(): JSX.Element {
  const router = useRouter();
  const { balance } = useBalance();
  const { user } = useAuth(); // ✅ Context preserved

  // Helper Component for List Items (Para makuha yung style ng nasa picture)
  const MenuItem = ({ icon, label, subLabel, onPress, color = COLORS.text }: any) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={[styles.menuIconContainer, { backgroundColor: COLORS.accentLight }]}>
        <Ionicons name={icon} size={22} color={COLORS.primary} />
      </View>
      <View style={styles.menuTextContainer}>
        <Text style={[styles.menuLabel, { color }]}>{label}</Text>
        {subLabel && <Text style={styles.menuSubLabel}>{subLabel}</Text>}
      </View>
      <Ionicons name="chevron-forward" size={20} color={COLORS.secondaryText} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />
      
      {/* --- HEADER (Clean White Style) --- */}
      <SafeAreaView style={styles.headerSafeArea}>
        <View style={styles.header}>
            <View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.driverName}>
                    {user?.name || user?.username || "Driver"} 👋
                </Text>
            </View>
            <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="notifications-outline" size={24} color={COLORS.text} />
            </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* --- EARNINGS SECTION (Clean Card) --- */}
        <View style={styles.earningsCard}>
            <View style={styles.earningsHeader}>
                <Ionicons name="stats-chart" size={18} color={COLORS.secondaryText} />
                <Text style={styles.earningsTitle}>Today's Earnings</Text>
            </View>
            
            <Text style={styles.balanceText}>
                ₱{balance.toLocaleString("en-PH", {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                })}
            </Text>

            {/* Stats Row */}
            <View style={styles.statsRow}>
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Trips</Text>
                    <Text style={styles.statValue}>5</Text>
                </View>
                <View style={styles.verticalDivider} />
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Online</Text>
                    <Text style={styles.statValue}>4h 20m</Text>
                </View>
                <View style={styles.verticalDivider} />
                <View style={styles.statItem}>
                    <Text style={styles.statLabel}>Rating</Text>
                    <Text style={styles.statValue}>4.9 ⭐</Text>
                </View>
            </View>
        </View>

        {/* --- OPPORTUNITIES / DELIVERIES (Highlighted) --- */}
        <Text style={styles.sectionTitle}>Opportunities</Text>
        <TouchableOpacity 
            style={styles.opportunityCard}
            onPress={() => router.push("/(driver)/subscreens/available-deliveries")}
        >
            <View>
                <Text style={styles.opportunityTitle}>Available Deliveries</Text>
                <Text style={styles.opportunitySubtitle}>High demand in your area 🔥</Text>
            </View>
            <View style={styles.arrowCircle}>
                 <Ionicons name="arrow-forward" size={20} color="#FFF" />
            </View>
        </TouchableOpacity>

        {/* --- MENU LIST (Replaced Grid Buttons with clean Rows) --- */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.menuListContainer}>
            <MenuItem 
                icon="cash-outline" 
                label="Cash Out" 
                subLabel="Transfer to bank or GCash"
                onPress={() => router.push("/(driver)/subscreens/cashout")} 
            />
            <View style={styles.divider} />
            <MenuItem 
                icon="receipt-outline" 
                label="Delivery History" 
                subLabel="Check your past trips"
                onPress={() => router.push("/(driver)/subscreens/delivery-history")} 
            />
            <View style={styles.divider} />
            <MenuItem 
                icon="pie-chart-outline" 
                label="Performance" 
                onPress={() => router.push("/(driver)/subscreens/driver-settings")} 
            />
        </View>

        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.menuListContainer}>
            <MenuItem 
                icon="settings-outline" 
                label="Settings" 
                onPress={() => router.push("/(driver)/subscreens/settings")} 
            />
            <View style={styles.divider} />
            <MenuItem 
                icon="chatbubble-ellipses-outline" 
                label="Support Center" 
                onPress={() => router.push("/(driver)/subscreens/support")} 
            />
        </View>

      </ScrollView>

      {/* --- GO ONLINE BUTTON (Floating) --- */}
      <View style={styles.floatingContainer}>
        <TouchableOpacity
            style={styles.goOnlineButton}
            onPress={() => {
             /* Logic mo dito */
            }}
        >
            <Text style={styles.goOnlineText}>GO ONLINE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Header
  headerSafeArea: { backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.l,
    paddingVertical: SPACING.m,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight! + 10 : SPACING.m,
  },
  greeting: { fontSize: 14, color: COLORS.secondaryText, fontWeight: "500" },
  driverName: { fontSize: 22, color: COLORS.text, fontWeight: "800", letterSpacing: -0.5 },
  iconButton: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: COLORS.card,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border
  },

  scrollContent: { paddingHorizontal: SPACING.l, paddingBottom: 100 },

  // Earnings Card
  earningsCard: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    padding: SPACING.l,
    marginTop: SPACING.m,
    borderWidth: 1, borderColor: COLORS.border,
    shadowColor: "#000", shadowOpacity: 0.03, shadowRadius: 10, elevation: 2
  },
  earningsHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 6 },
  earningsTitle: { fontSize: 13, color: COLORS.secondaryText, fontWeight: "600", textTransform: 'uppercase' },
  balanceText: { fontSize: 36, fontWeight: "900", color: COLORS.text, letterSpacing: -1 },
  
  // Stats Row
  statsRow: { flexDirection: 'row', marginTop: SPACING.l, paddingTop: SPACING.l, borderTopWidth: 1, borderTopColor: COLORS.border },
  statItem: { flex: 1, alignItems: 'center' },
  statLabel: { fontSize: 12, color: COLORS.secondaryText, marginBottom: 4 },
  statValue: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  verticalDivider: { width: 1, height: '80%', backgroundColor: COLORS.border },

  // Section Titles
  sectionTitle: {
    fontSize: 18, fontWeight: "700", color: COLORS.text,
    marginTop: SPACING.xl, marginBottom: SPACING.s
  },

  // Opportunity Card
  opportunityCard: {
    backgroundColor: COLORS.primary,
    borderRadius: RADIUS,
    padding: SPACING.l,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4
  },
  opportunityTitle: { fontSize: 16, fontWeight: "700", color: "#FFF" },
  opportunitySubtitle: { fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 2 },
  arrowCircle: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center', alignItems: 'center'
  },

  // Menu List Items
  menuListContainer: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    borderWidth: 1, borderColor: COLORS.border,
    overflow: 'hidden'
  },
  menuItem: {
    flexDirection: 'row', alignItems: 'center',
    paddingVertical: SPACING.l, paddingHorizontal: SPACING.l,
  },
  menuIconContainer: {
    width: 38, height: 38, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
    marginRight: SPACING.m
  },
  menuTextContainer: { flex: 1 },
  menuLabel: { fontSize: 15, fontWeight: "600" },
  menuSubLabel: { fontSize: 12, color: COLORS.secondaryText, marginTop: 1 },
  divider: { height: 1, backgroundColor: COLORS.border, marginLeft: 66 },

  // Floating Button
  floatingContainer: {
    position: "absolute", bottom: 30, left: SPACING.l, right: SPACING.l,
  },
  goOnlineButton: {
    backgroundColor: COLORS.primary,
    height: 56, borderRadius: 28,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 10, elevation: 6
  },
  goOnlineText: { fontSize: 16, fontWeight: "800", color: "#FFF", letterSpacing: 1 }
});