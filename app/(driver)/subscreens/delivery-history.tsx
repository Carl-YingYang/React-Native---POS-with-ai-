import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    FlatList,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    View
} from "react-native";

const THEME_COLOR = "#4B0082";
const BG_COLOR = "#F3F3F8";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#222";
const TEXT_MUTED = "#666";

const DELIVERY_HISTORY = [
    { id: "1", orderId: "ORD-2001", pickup: "Jollibee Sta. Maria", dropoff: "Brgy. Pulong Buhangin", earnings: "₱120", date: "Oct 16, 2025", status: "Completed" },
    { id: "2", orderId: "ORD-2002", pickup: "McDo Bocaue", dropoff: "Brgy. Turo", earnings: "₱150", date: "Oct 16, 2025", status: "Completed" },
    { id: "3", orderId: "ORD-1999", pickup: "Starbucks Malolos", dropoff: "City Hall", earnings: "₱200", date: "Oct 15, 2025", status: "Completed" },
    { id: "4", orderId: "ORD-1998", pickup: "KFC Baliwag", dropoff: "San Miguel", earnings: "₱180", date: "Oct 15, 2025", status: "Completed" },
    { id: "5", orderId: "ORD-1997", pickup: "Greenwich Plaridel", dropoff: "Sto. Niño", earnings: "₱140", date: "Oct 14, 2025", status: "Completed" },
];

export default function DeliveryHistoryScreen() {
    const router = useRouter();
    const [filter, setFilter] = useState("All");

    const DeliveryCard = ({ item }: any) => (
        <View style={styles.deliveryCard}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.orderId}>{item.orderId}</Text>
                    <Text style={styles.date}>{item.date}</Text>
                </View>
                <Text style={styles.earnings}>{item.earnings}</Text>
            </View>
            <View style={styles.locationInfo}>
                <View style={styles.locationRow}>
                    <Ionicons name="arrow-up-circle" size={14} color="#10B981" />
                    <Text style={styles.locationText}> {item.pickup}</Text>
                </View>
                <View style={styles.locationRow}>
                    <Ionicons name="arrow-down-circle" size={14} color="#EF4444" />
                    <Text style={styles.locationText}> {item.dropoff}</Text>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={THEME_COLOR} />
            
            {/* Stats Summary */}
            <View style={styles.summaryCard}>
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Total Deliveries</Text>
                    <Text style={styles.summaryValue}>{DELIVERY_HISTORY.length}</Text>
                </View>
                <View style={styles.summaryItem}>
                    <Text style={styles.summaryLabel}>Total Earnings</Text>
                    <Text style={styles.summaryValue}>₱790</Text>
                </View>
            </View>

            {/* Delivery List */}
            <FlatList
                data={DELIVERY_HISTORY}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <DeliveryCard item={item} />}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: BG_COLOR },
    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        // Adjusted paddingTop to be safer across platforms (using 50 for iOS status bar)
        paddingTop: Platform.OS === "ios" ? 50 : 40, 
        paddingHorizontal: 20,
        paddingBottom: 15,
        backgroundColor: THEME_COLOR,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
    },
    headerTitle: { fontSize: 18, fontWeight: "700", color: "#fff" },
    summaryCard: {
        flexDirection: "row",
        backgroundColor: CARD_BG,
        marginHorizontal: 20,
        marginTop: 20,
        marginBottom: 15,
        padding: 16,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
    },
    summaryItem: { flex: 1, alignItems: "center" },
    summaryLabel: { fontSize: 12, color: TEXT_MUTED, marginBottom: 4 },
    summaryValue: { fontSize: 20, fontWeight: "700", color: TEXT_DARK },
    list: { paddingHorizontal: 20, paddingBottom: 20 },
    deliveryCard: {
        backgroundColor: CARD_BG,
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 3,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 10,
    },
    orderId: { fontSize: 15, fontWeight: "700", color: TEXT_DARK },
    date: { fontSize: 12, color: TEXT_MUTED, marginTop: 2 },
    earnings: { fontSize: 16, fontWeight: "700", color: "#10B981" },
    locationInfo: { marginTop: 8 },
    locationRow: { flexDirection: "row", alignItems: "center", marginVertical: 2 },
    locationText: { fontSize: 13, color: TEXT_DARK, marginLeft: 4 },
});