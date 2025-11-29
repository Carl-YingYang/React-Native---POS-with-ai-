import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { JSX, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import MapView, { Marker } from "react-native-maps";

// --- UPDATED THEME (Matched with DriverHomeScreen) ---
const COLORS = {
  primary: "#4B0082",   // Indigo
  background: "#F9FAFC", // Very light gray/white
  card: "#FFFFFF",
  text: "#111827",       // Almost black
  secondaryText: "#6B7280",
  border: "#E5E7EB",
  accentLight: "#F3E8FF", 
  success: "#10B981",
  danger: "#EF4444",
  overlay: "rgba(0,0,0,0.4)",
};

const SPACING = { s: 8, m: 12, l: 16, xl: 24 };
const RADIUS = 16;

// --- Interface para sa Mock Data ---
interface Delivery {
  id: string;
  restaurant: string;
  logo: any;
  pickup: string;
  destination: string;
  commission: string;
  distance: string;
  estTime: string;
  coords: { latitude: number; longitude: number };
}

// --- MOCK DATA ---
const MOCK_DELIVERIES: Delivery[] = [
  {
    id: "d1",
    restaurant: "Mang Inasal",
    logo: require("../../../assets/logo/inasal.png"),
    pickup: "Mang Inasal - SM Fairview",
    destination: "San Jose Del Monte, Bulacan",
    commission: "₱150",
    distance: "5.2 km",
    estTime: "15 mins",
    coords: { latitude: 14.813, longitude: 121.045 },
  },
  // Pwede magdagdag pa dito
];

// --- Helper Component para sa Info Row ---
const DetailRow = ({
  label,
  value,
  isTotal = false,
}: {
  label: string;
  value: string;
  isTotal?: boolean;
}) => (
  <View style={styles.detailRow}>
    <Text style={styles.detailLabel}>{label}</Text>
    <Text style={[styles.detailValue, isTotal && styles.detailTotal]}>
      {value}
    </Text>
  </View>
);

export default function AvailableDeliveriesScreen(): JSX.Element {
  const router = useRouter();

  // --- States ---
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState<Delivery | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleOpenModal = (item: Delivery) => {
    setSelectedDelivery(item);
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
    setTimeout(() => setSelectedDelivery(null), 300);
  };

  const handleAcceptDelivery = async () => {
    setIsLoading(true);
    
    // Logic simulation
    console.log("Accepting order:", selectedDelivery?.id);
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    
    setIsLoading(false);
    handleCloseModal();
    
    // Navigate to Delivery Screen
    router.push({
      pathname: "/(driver)/(tabs)/delivery",
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* --- LIST OF DELIVERIES --- */}
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.sectionTitle}>Available Nearby</Text>
        
        {MOCK_DELIVERIES.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => handleOpenModal(item)}
          >
            <View style={styles.cardRow}>
              {/* Logo Container */}
              <View style={styles.logoContainer}>
                  <Image source={item.logo} style={styles.logo} resizeMode="contain" />
              </View>
              
              {/* Text Info */}
              <View style={styles.cardInfo}>
                <View style={styles.cardHeaderRow}>
                    <Text style={styles.restaurant}>{item.restaurant}</Text>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.distance}</Text>
                    </View>
                </View>
                
                <View style={styles.locationRow}>
                    <Ionicons name="location-outline" size={14} color={COLORS.secondaryText} />
                    <Text style={styles.destination} numberOfLines={1}>
                    {item.destination}
                    </Text>
                </View>

                <View style={styles.commissionRow}>
                    <Text style={styles.estTime}>{item.estTime} • </Text>
                    <Text style={styles.commission}>Earn {item.commission}</Text>
                </View>
              </View>

              {/* Arrow */}
              <Ionicons name="chevron-forward" size={20} color={COLORS.secondaryText} />
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* --- DELIVERY DETAIL MODAL --- */}
      <Modal
        animationType="slide"
        transparent
        visible={modalVisible}
        onRequestClose={handleCloseModal}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Modal Header (Drag Indicator) */}
            <View style={styles.dragIndicator} />

            {/* Header Info */}
            <View style={styles.modalHeader}>
                <View style={styles.modalLogoContainer}>
                    <Image source={selectedDelivery?.logo} style={styles.modalLogo} resizeMode="contain" />
                </View>
                <View>
                    <Text style={styles.modalTitle}>{selectedDelivery?.restaurant}</Text>
                    <Text style={styles.modalSubtitle}>Delivery Request</Text>
                </View>
            </View>

            {/* Map View */}
            <View style={styles.mapContainer}>
                <MapView
                style={styles.map}
                initialRegion={{
                    latitude: selectedDelivery?.coords.latitude || 14.583,
                    longitude: selectedDelivery?.coords.longitude || 120.98,
                    latitudeDelta: 0.01,
                    longitudeDelta: 0.01,
                }}
                pointerEvents="none" // Disable interaction for preview
                scrollEnabled={false}
                zoomEnabled={false}
                >
                {selectedDelivery && (
                    <Marker
                    coordinate={selectedDelivery.coords}
                    pinColor={COLORS.primary}
                    />
                )}
                </MapView>
            </View>

            {/* Details List */}
            <View style={styles.detailsContainer}>
              <DetailRow label="Pickup" value={selectedDelivery?.pickup || ""} />
              <DetailRow label="Drop-off" value={selectedDelivery?.destination || ""} />
              <DetailRow label="Total Distance" value={selectedDelivery?.distance || ""} />
              <View style={styles.divider} />
              <DetailRow label="Estimated Earnings" value={selectedDelivery?.commission || ""} isTotal />
            </View>

            {/* Action Buttons */}
            <View style={styles.modalButtonRow}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonCancel]}
                onPress={handleCloseModal}
                disabled={isLoading}
              >
                <Text style={styles.modalButtonTextCancel}>Decline</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.modalButtonConfirm]}
                onPress={handleAcceptDelivery}
                disabled={isLoading}
              >
                {isLoading ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.modalButtonTextConfirm}>Accept Order</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  backButton: { padding: 8, marginLeft: -8 },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },

  scrollContent: { paddingHorizontal: SPACING.l, paddingBottom: 40 },
  sectionTitle: { fontSize: 14, fontWeight: "600", color: COLORS.secondaryText, marginBottom: SPACING.m, marginTop: SPACING.s, textTransform: 'uppercase' },

  // Card
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS,
    padding: SPACING.m,
    marginBottom: SPACING.m,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  cardRow: { flexDirection: 'row', alignItems: 'center' },
  logoContainer: {
    width: 50, height: 50, borderRadius: 12,
    backgroundColor: COLORS.background,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
    marginRight: SPACING.m
  },
  logo: { width: 32, height: 32 },
  cardInfo: { flex: 1, marginRight: SPACING.s },
  cardHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  restaurant: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  badge: { backgroundColor: COLORS.accentLight, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  badgeText: { fontSize: 11, fontWeight: "700", color: COLORS.primary },
  
  locationRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  destination: { fontSize: 13, color: COLORS.secondaryText, marginLeft: 4, flex: 1 },
  
  commissionRow: { flexDirection: 'row', alignItems: 'center' },
  estTime: { fontSize: 13, color: COLORS.secondaryText },
  commission: { fontSize: 14, fontWeight: "700", color: COLORS.success },

  // --- MODAL ---
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING.l,
    paddingBottom: Platform.OS === 'ios' ? 40 : SPACING.l,
  },
  dragIndicator: {
    width: 40, height: 4, backgroundColor: COLORS.border,
    borderRadius: 2, alignSelf: 'center', marginBottom: SPACING.l
  },
  modalHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SPACING.l },
  modalLogoContainer: {
    width: 48, height: 48, borderRadius: 12,
    backgroundColor: COLORS.background,
    justifyContent: 'center', alignItems: 'center',
    marginRight: SPACING.m, borderWidth: 1, borderColor: COLORS.border
  },
  modalLogo: { width: 30, height: 30 },
  modalTitle: { fontSize: 18, fontWeight: "800", color: COLORS.text },
  modalSubtitle: { fontSize: 14, color: COLORS.secondaryText },

  mapContainer: {
    height: 160, borderRadius: RADIUS, overflow: 'hidden',
    borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.l
  },
  map: { width: "100%", height: "100%" },

  detailsContainer: { marginBottom: SPACING.xl },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  detailLabel: { fontSize: 14, color: COLORS.secondaryText },
  detailValue: { fontSize: 14, fontWeight: "600", color: COLORS.text, flex: 1, textAlign: 'right' },
  detailTotal: { fontSize: 18, fontWeight: "800", color: COLORS.success },
  divider: { height: 1, backgroundColor: COLORS.border, marginVertical: SPACING.s },

  modalButtonRow: { flexDirection: "row", gap: SPACING.m },
  modalButton: {
    flex: 1, paddingVertical: 16, borderRadius: RADIUS,
    alignItems: "center", justifyContent: "center",
  },
  modalButtonCancel: { backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border },
  modalButtonTextCancel: { fontSize: 15, fontWeight: "700", color: COLORS.secondaryText },
  
  modalButtonConfirm: { backgroundColor: COLORS.primary, shadowColor: COLORS.primary, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4 },
  modalButtonTextConfirm: { fontSize: 15, fontWeight: "700", color: "#FFF" },
});