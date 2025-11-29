import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  FlatList,
  Modal,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";
import { useCart } from "../../../contexts/CartContext";

const COLORS = {
  primary: "#6366F1",
  primaryLight: "#818CF8",
  accent: "#EC4899",
  background: "#F8FAFC",
  card: "#FFFFFF",
  text: "#0F172A",
  textSecondary: "#64748B",
  muted: "#94A3B8",
  border: "#E2E8F0",
  success: "#10B981",
  danger: "#EF4444",
};

export default function OrderHistoryScreen() {
  const router = useRouter();
  const { transactions, deleteTransaction } = useCart(); // ✅ Added deleteTransaction

  const [selectedTransaction, setSelectedTransaction] = useState<any | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  // ✅ Format date & time
  const formatDate = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (date: Date | string) => {
    const d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // ✅ When a transaction is pressed
  const openTransactionDetails = (transaction: any) => {
    setSelectedTransaction(transaction);
    setIsModalVisible(true);
  };

  // ✅ Updated handleDelete
  const handleDelete = (id: string) => {
    Alert.alert(
      "Delete Order",
      "Are you sure you want to delete this order?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteTransaction(id),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* === Empty State === */}
      
      {transactions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="receipt-outline" size={64} color={COLORS.muted} />
          <Text style={styles.emptyTitle}>No Order History</Text>
          <Text style={styles.emptyText}>Your completed orders will appear here</Text>
          <TouchableOpacity
            style={styles.browseButton}
            onPress={() => router.push("../../(user)/home")}
            activeOpacity={0.8}
          >
            <Text style={styles.browseButtonText}>Browse Menu</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={transactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.simpleCard}
              onPress={() => openTransactionDetails(item)}
              activeOpacity={0.8}
            >
              <View style={{ flex: 1 }}>
                <Text style={styles.restaurantName}>{item.restaurant || "Restaurant"}</Text>
                <Text style={styles.orderDate}>
                  {formatDate(item.date)} • {formatTime(item.date)}
                </Text>
                <Text style={styles.orderTotal}>₱{item.total.toFixed(2)}</Text>
              </View>
              <TouchableOpacity
                onPress={() => handleDelete(item.id)}
                style={styles.deleteButton}
              >
                <Ionicons name="trash" size={20} color={COLORS.card} />
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* === Full Info Modal === */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <TouchableOpacity
              onPress={() => setIsModalVisible(false)}
              style={styles.modalCloseButton}
            >
              <Ionicons name="close" size={22} color={COLORS.text} />
            </TouchableOpacity>

            {selectedTransaction && (
              <>
                <Text style={styles.modalTitle}>
                  {selectedTransaction.restaurant || "Restaurant"}
                </Text>
                <Text style={styles.modalSubText}>
                  {formatDate(selectedTransaction.date)} •{" "}
                  {formatTime(selectedTransaction.date)}
                </Text>

                <View style={styles.modalDivider} />

                <Text style={styles.modalSectionTitle}>
                  Items ({selectedTransaction.items.length})
                </Text>
                {selectedTransaction.items.map((i: any, index: number) => (
                  <View key={index} style={styles.itemRow}>
                    <Text style={styles.itemEmoji}>{i.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.itemName}>{i.name}</Text>
                      <Text style={styles.itemQuantity}>Qty: {i.quantity}</Text>
                    </View>
                    <Text style={styles.itemPrice}>
                      ₱{(i.price * i.quantity).toFixed(2)}
                    </Text>
                  </View>
                ))}

                <View style={styles.modalDivider} />

                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Total</Text>
                  <Text style={styles.summaryValue}>
                    ₱{selectedTransaction.total.toFixed(2)}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Cash</Text>
                  <Text style={styles.summaryValue}>
                    ₱{selectedTransaction.cash.toFixed(2)}
                  </Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.changeLabel}>Change</Text>
                  <Text style={styles.changeValue}>
                    ₱{selectedTransaction.change.toFixed(2)}
                  </Text>
                </View>

                <Text style={styles.modalOrderId}>
                  Order ID: {selectedTransaction.id}
                </Text>
              </>
            )}
          </View>
        </View>
      </Modal>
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
  headerContent: { flex: 1, alignItems: "center" },
  headerTitle: { fontSize: 20, fontWeight: "700", color: COLORS.text },
  headerSubtitle: { fontSize: 13, color: COLORS.textSecondary },
  listContent: { padding: 16, paddingBottom: 40 },
  simpleCard: {
    backgroundColor: COLORS.card,
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    elevation: 2,
  },
  restaurantName: { fontSize: 16, fontWeight: "600", color: COLORS.text },
  orderDate: { fontSize: 12, color: COLORS.textSecondary },
  orderTotal: {
    fontSize: 14,
    color: COLORS.primary,
    fontWeight: "700",
    marginTop: 4,
  },
  deleteButton: {
    backgroundColor: COLORS.danger,
    padding: 10,
    borderRadius: 10,
    marginLeft: 10,
  },
  // === Modal ===
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalCard: {
    width: "100%",
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 20,
    maxHeight: "85%",
  },
  modalCloseButton: {
    alignSelf: "flex-end",
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
  },
  modalSubText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    textAlign: "center",
    marginBottom: 10,
  },
  modalDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 10,
  },
  modalSectionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 10,
  },
  itemRow: { flexDirection: "row", alignItems: "center", marginBottom: 10 },
  itemEmoji: { fontSize: 28, marginRight: 10 },
  itemName: { fontSize: 14, fontWeight: "600", color: COLORS.text },
  itemQuantity: { fontSize: 12, color: COLORS.textSecondary },
  itemPrice: { fontSize: 14, fontWeight: "700", color: COLORS.primary },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  summaryLabel: { fontSize: 14, color: COLORS.textSecondary },
  summaryValue: { fontSize: 14, fontWeight: "600", color: COLORS.text },
  changeLabel: { fontSize: 15, fontWeight: "600", color: COLORS.text },
  changeValue: { fontSize: 16, fontWeight: "700", color: COLORS.success },
  modalOrderId: {
    textAlign: "center",
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 10,
  },
  // === Empty ===
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  emptyTitle: { fontSize: 22, fontWeight: "700", color: COLORS.text, marginTop: 20 },
  emptyText: { fontSize: 15, color: COLORS.textSecondary, textAlign: "center" },
  browseButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 24,
  },
  browseButtonText: { fontSize: 15, fontWeight: "600", color: COLORS.card },
});
