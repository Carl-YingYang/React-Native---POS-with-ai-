import { Ionicons } from "@expo/vector-icons"; // ✅ Added for pro icons
import { useRouter } from "expo-router";
import * as React from 'react';
import { useEffect, useState } from 'react';
import {
  Dimensions,
  Platform,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useProducts } from '../../../contexts/ProductContext';

const { width } = Dimensions.get('window');

// --- UPDATED MODERN THEME ---
const COLORS = {
  primary: "#1B5E20",     // Deep Green (Mang Inasal inspired)
  primaryLight: "#E8F5E9",
  accent: "#FBC02D",      // Rich Yellow
  background: "#F9FAFC",  // Modern Clean BG
  card: "#FFFFFF",
  textDark: "#111827",
  textGray: "#6B7280",
  danger: "#EF4444",
  success: "#10B981",
  border: "#E5E7EB",
};

const SPACING = { s: 8, m: 12, l: 16, xl: 24 };
const RADIUS = 16;

// --- TYPES (Preserved) ---
type StatCardProps = {
  icon: keyof typeof Ionicons.glyphMap; // Updated to use Ionicons
  value: string | number;
  label: string;
  color: string;
  bg: string;
};

type ReservationItemProps = {
  name: string;
  time: string;
  isUrgent?: boolean;
};

// --- HELPER FUNCTION (Preserved) ---
const calculateTotalValue = (products: any[]) => {
  return products.reduce((sum, p) => sum + (p.price || 0) * (p.stock || 0), 0);
};

// --- COMPONENTS ---

// 1. Modern Stat Card
const StatCard: React.FC<StatCardProps> = ({ icon, value, label, color, bg }) => (
  <View style={styles.statCard}>
    <View style={[styles.statIconContainer, { backgroundColor: bg }]}>
      <Ionicons name={icon} size={20} color={color} />
    </View>
    <View style={styles.statContent}>
      <Text style={styles.statValue} numberOfLines={1}>{value}</Text>
      <Text style={styles.statLabel} numberOfLines={1}>{label}</Text>
    </View>
  </View>
);

// 2. Modern Reservation Item
const ReservationItem: React.FC<ReservationItemProps> = ({ name, time, isUrgent }) => (
  <View style={[styles.reservationRow, isUrgent && styles.reservationUrgent]}>
    <View style={[styles.avatarPlaceholder, isUrgent ? { backgroundColor: '#FEE2E2' } : { backgroundColor: '#F3F4F6' }]}>
      <Text style={[styles.avatarText, isUrgent ? { color: COLORS.danger } : { color: COLORS.textGray }]}>
        {name.charAt(0)}
      </Text>
    </View>
    <View style={{ flex: 1 }}>
      <Text style={styles.resName}>{name}</Text>
      <Text style={styles.resTime}>{time}</Text>
    </View>
    {isUrgent && (
      <View style={styles.urgentBadge}>
        <Text style={styles.urgentText}>Urgent</Text>
      </View>
    )}
  </View>
);

// --- MAIN SCREEN ---
const SellerHomeScreen: React.FC = () => {
  const router = useRouter();
  const { products } = useProducts();

  // --- Derived values (LOGIC PRESERVED) ---
  const totalValue = calculateTotalValue(products);
  const lowStockCount = products.filter((p) => p.stock < 10 && p.stock > 0).length;
  const outOfStockCount = products.filter((p) => p.stock === 0).length;

  const [filtered, setFiltered] = useState(products);

  useEffect(() => {
    const filteredData = products.filter((p) => p.stock >= 0);
    setFiltered(filteredData);
  }, [products]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* --- HEADER --- */}
      <SafeAreaView style={styles.headerSafeArea}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Magandang Araw, Chef! 👋</Text>
            <Text style={styles.storeName}>Mang Inasal Grill House</Text>
          </View>
          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>OPEN</Text>
          </View>
        </View>
      </SafeAreaView>

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        contentContainerStyle={styles.scrollContent}
      >
        
        {/* --- METRICS GRID --- */}
        <Text style={styles.sectionTitle}>Overview</Text>
        <View style={styles.gridContainer}>
          <StatCard 
            icon="cube-outline" 
            value={products.length} 
            label="Total Products" 
            color={COLORS.primary} 
            bg={COLORS.primaryLight} 
          />
          <StatCard 
            icon="alert-circle-outline" 
            value={lowStockCount} 
            label="Low Stock" 
            color="#F59E0B" 
            bg="#FEF3C7" 
          />
          <StatCard 
            icon="wallet-outline" 
            value={`₱${(totalValue / 1000).toFixed(1)}k`} 
            label="Inventory Val." 
            color={COLORS.primary} 
            bg={COLORS.primaryLight} 
          />
          <StatCard 
            icon="close-circle-outline" 
            value={outOfStockCount} 
            label="Sold Out" 
            color={COLORS.danger} 
            bg="#FEE2E2" 
          />
        </View>

        {/* --- MANAGEMENT TOOLS (Quick Actions) --- */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsRow}>
          
          <TouchableOpacity 
            style={styles.actionBtn}
            activeOpacity={0.8}
            onPress={() => router.push("/(seller)/subscreens/menu-editor")}
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#E0F2F1' }]}>
              <Ionicons name="restaurant-outline" size={24} color="#00695C" />
            </View>
            <Text style={styles.actionLabel}>Menu</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionBtn}
            activeOpacity={0.8}
            onPress={() => router.push("/(seller)/subscreens/reservations")}
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#FFF3E0' }]}>
              <Ionicons name="calendar-outline" size={24} color="#E65100" />
            </View>
            <Text style={styles.actionLabel}>Bookings</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionBtn}
            activeOpacity={0.8}
            onPress={() => router.push("/(seller)/subscreens/analytics")}
          >
            <View style={[styles.actionIconBox, { backgroundColor: '#E3F2FD' }]}>
              <Ionicons name="bar-chart-outline" size={24} color="#1565C0" />
            </View>
            <Text style={styles.actionLabel}>Analytics</Text>
          </TouchableOpacity>

           <TouchableOpacity 
            style={styles.actionBtn}
            activeOpacity={0.8}
            onPress={() => router.push("/(seller)/subscreens/add-product")}
          >
            <View style={[styles.actionIconBox, { backgroundColor: COLORS.primaryLight }]}>
              <Ionicons name="add" size={28} color={COLORS.primary} />
            </View>
            <Text style={styles.actionLabel}>Add Item</Text>
          </TouchableOpacity>

        </View>

        {/* --- HIGHLIGHT CARD (Top Seller) --- */}
        <View style={styles.highlightCard}>
          <View style={styles.highlightContent}>
            <View style={styles.starBadge}>
               <Ionicons name="star" size={14} color="#FFF" />
            </View>
            <View>
              <Text style={styles.highlightLabel}>Today's Top Seller</Text>
              <Text style={styles.highlightItem}>Chicken Inasal - Paa 🍗</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.viewLink}>
             <Ionicons name="chevron-forward" size={20} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* --- UPCOMING RESERVATIONS --- */}
        <View style={styles.sectionHeaderRow}>
           <Text style={styles.sectionTitle}>Incoming Reservations</Text>
           <TouchableOpacity onPress={() => router.push("/(seller)/subscreens/reservations")}>
              <Text style={styles.seeAllText}>See all</Text>
           </TouchableOpacity>
        </View>

        <View style={styles.reservationsContainer}>
          <ReservationItem name="Juan Dela Cruz" time="4 guests • 7:00 PM Today" isUrgent />
          <View style={styles.divider} />
          <ReservationItem name="Maria Santos" time="2 guests • 8:30 PM Today" />
        </View>

      </ScrollView>
    </View>
  );
};

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  
  // Header
  headerSafeArea: { backgroundColor: COLORS.background },
  header: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.l,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight! + 20 : SPACING.l,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  greeting: { fontSize: 14, color: COLORS.textGray, fontWeight: "500" },
  storeName: { fontSize: 22, fontWeight: "800", color: COLORS.textDark, letterSpacing: -0.5 },
  statusBadge: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: '#DCFCE7', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 20
  },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success, marginRight: 6 },
  statusText: { fontSize: 12, fontWeight: "700", color: '#166534' },

  scrollContent: { paddingHorizontal: SPACING.xl, paddingBottom: 100 },
  sectionTitle: { fontSize: 18, fontWeight: "700", color: COLORS.textDark, marginTop: SPACING.xl, marginBottom: SPACING.m },

  // Grid Metrics
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: SPACING.m,
  },
  statCard: {
    width: (width - 48 - SPACING.m) / 2, // 2 columns
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    padding: SPACING.m,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconContainer: {
    width: 36, height: 36, borderRadius: 10,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 10,
  },
  statContent: { flex: 1 },
  statValue: { fontSize: 16, fontWeight: "800", color: COLORS.textDark },
  statLabel: { fontSize: 11, color: COLORS.textGray, marginTop: 2 },

  // Actions Row
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    padding: SPACING.l,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000", shadowOpacity: 0.02, shadowRadius: 8, elevation: 2
  },
  actionBtn: { alignItems: 'center', flex: 1 },
  actionIconBox: {
    width: 50, height: 50, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: { fontSize: 12, fontWeight: "600", color: COLORS.textDark },

  // Highlight Card
  highlightCard: {
    marginTop: SPACING.xl,
    backgroundColor: '#FEF9C3', // Light yellow bg
    borderRadius: RADIUS,
    padding: SPACING.l,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#FDE047',
  },
  highlightContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  starBadge: {
    width: 24, height: 24, borderRadius: 12,
    backgroundColor: '#EAB308',
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  highlightLabel: { fontSize: 12, color: '#854D0E', fontWeight: '600', textTransform: 'uppercase' },
  highlightItem: { fontSize: 15, color: '#422006', fontWeight: '800', marginTop: 2 },
  viewLink: {
    padding: 8,
  },

  // Reservations
  sectionHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SPACING.l },
  seeAllText: { fontSize: 14, color: COLORS.primary, fontWeight: '600' },
  
  reservationsContainer: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    paddingVertical: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  reservationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.l,
  },
  reservationUrgent: { backgroundColor: '#FFF1F2' },
  avatarPlaceholder: {
    width: 40, height: 40, borderRadius: 20,
    justifyContent: 'center', alignItems: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 16, fontWeight: '700' },
  resName: { fontSize: 15, fontWeight: '700', color: COLORS.textDark },
  resTime: { fontSize: 13, color: COLORS.textGray, marginTop: 2 },
  urgentBadge: {
    backgroundColor: '#FECACA',
    paddingHorizontal: 8, paddingVertical: 4,
    borderRadius: 6,
  },
  urgentText: { fontSize: 10, fontWeight: '700', color: '#991B1B' },
  divider: { height: 1, backgroundColor: COLORS.border, marginHorizontal: SPACING.l },
});

export default SellerHomeScreen;