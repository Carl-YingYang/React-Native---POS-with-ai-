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
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { CartItem, useCart } from "../../../contexts/CartContext";

const COLORS = {
  primary: "#6A0DAD",
  primaryLight: "#F3E8FF",
  secondary: "#FFC107",
  background: "#FAFAFB",
  card: "#FFFFFF",
  text: "#1F2937",
  textLight: "#6B7280",
  border: "#E5E7EB",
  success: "#22C55E",
  danger: "#EF4444",
};

const formatMoney = (amount: number | string): string => {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(num) || num === null) return "0.00";
  return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export default function CartScreen() {
  const router = useRouter();
  const { cartItems, updateQuantity, removeFromCart, getCartTotal, completeTransaction } = useCart();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [cashInput, setCashInput] = useState("");

  const total = getCartTotal();
  const cashReceived = parseFloat(cashInput) || 0;
  const change = cashReceived - total;

  const handleCheckout = () => {
    if (cartItems.length === 0) return Alert.alert("Empty Cart", "Please add items first!");
    setShowPaymentModal(true);
  };

  const handlePayment = () => {
    if (cashReceived < total) {
      Alert.alert("Insufficient Cash", `Need ₱${formatMoney(total - cashReceived)} more`);
      return;
    }
    completeTransaction(cashReceived);
    Alert.alert("Payment Success ✅", `Change: ₱${formatMoney(change)}`, [
      {
        text: "New Transaction",
        onPress: () => {
          setShowPaymentModal(false);
          setCashInput("");
          router.push("../../(user)/home");
        },
      },
    ]);
  };

  const CartItemCard = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <Text style={styles.itemIcon}>{item.icon}</Text>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>₱{formatMoney(item.price)}</Text>
        <Text style={styles.itemSubtotal}>₱{formatMoney(item.price * item.quantity)}</Text>
      </View>

      <View style={styles.quantityControls}>
        <TouchableOpacity
          style={styles.quantityBtn}
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
          disabled={item.quantity <= 1}
        >
          <Ionicons name="remove-outline" size={18} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.quantityText}>{item.quantity}</Text>
        <TouchableOpacity
          style={styles.quantityBtn}
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Ionicons name="add-outline" size={18} color="#fff" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.removeBtn} onPress={() => removeFromCart(item.id)}>
        <Ionicons name="trash-outline" size={20} color={COLORS.card} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🛒</Text>
          <Text style={styles.emptyTitle}>Your Cart is Empty</Text>
          <Text style={styles.emptyText}>Start adding items to get started.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => <CartItemCard item={item} />}
            contentContainerStyle={styles.cartList}
          />

          <View style={styles.totalSection}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>₱{formatMoney(total)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} onPress={handleCheckout}>
              <Text style={styles.checkoutBtnText}>Checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}

      {/* Payment Modal */}
      <Modal visible={showPaymentModal} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Payment</Text>

            <Text style={styles.modalTotalLabel}>Amount Due</Text>
            <Text style={styles.modalTotalAmount}>₱{formatMoney(total)}</Text>

            <Text style={styles.inputLabel}>Cash Received</Text>
            <TextInput
              style={styles.cashInput}
              placeholder="Enter cash"
              keyboardType="numeric"
              value={cashInput}
              onChangeText={setCashInput}
            />

            {cashInput.length > 0 && (
              <View
                style={[
                  styles.changeSection,
                  change >= 0 ? styles.changeSuccess : styles.changeDanger,
                ]}
              >
                <Text style={styles.changeLabel}>
                  {change >= 0 ? "Change" : "Remaining"}
                </Text>
                <Text
                  style={[
                    styles.changeAmount,
                    change >= 0 ? styles.changeAmountSuccess : styles.changeAmountDanger,
                  ]}
                >
                  ₱{formatMoney(Math.abs(change))}
                </Text>
              </View>
            )}

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setShowPaymentModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalConfirmBtn, cashReceived < total && styles.modalConfirmBtnDisabled]}
                onPress={handlePayment}
                disabled={cashReceived < total}
              >
                <Text style={styles.modalConfirmText}>Confirm</Text>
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

  backIcon: { fontSize: 18, color: COLORS.primary, fontWeight: "700" },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },

  // Empty
  emptyContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyIcon: { fontSize: 70, marginBottom: 10 },
  emptyTitle: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  emptyText: { fontSize: 14, color: COLORS.textLight, textAlign: "center" },

  // Cart items
  cartList: { padding: 14, paddingBottom: 100 },
  cartItem: {
    flexDirection: "row",
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
  },
  itemIcon: { fontSize: 26, marginRight: 10 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 14, fontWeight: "600", color: COLORS.text },
  itemPrice: { fontSize: 12, color: COLORS.textLight },
  itemSubtotal: { fontSize: 13, fontWeight: "700", color: COLORS.primary, marginTop: 2 },

  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: COLORS.primary,
    marginRight: 6,
    paddingHorizontal: 6,
  },
  quantityBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },
  quantityText: { fontSize: 14, fontWeight: "700", color: "#fff", marginHorizontal: 6 },

  removeBtn: {
    backgroundColor: COLORS.danger,
    borderRadius: 8,
    padding: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  // Total
  totalSection: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.card,
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  totalLabel: { fontSize: 16, fontWeight: "600", color: COLORS.text },
  totalAmount: { fontSize: 24, fontWeight: "800", color: COLORS.primary },
  checkoutBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  checkoutBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  modalContent: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 20,
    width: "90%",
    maxWidth: 360,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 10,
    color: COLORS.text,
  },
  modalTotalLabel: { fontSize: 14, color: COLORS.textLight, textAlign: "center" },
  modalTotalAmount: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.primary,
    textAlign: "center",
    marginBottom: 15,
  },
  inputLabel: { fontSize: 14, color: COLORS.text, marginBottom: 6 },
  cashInput: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    textAlign: "right",
    color: COLORS.text,
    marginBottom: 14,
  },
  changeSection: {
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 1,
  },
  changeSuccess: { borderColor: COLORS.success, backgroundColor: "#DCFCE7" },
  changeDanger: { borderColor: COLORS.danger, backgroundColor: "#FEE2E2" },
  changeLabel: { fontSize: 14, fontWeight: "600" },
  changeAmount: { fontSize: 22, fontWeight: "800" },
  changeAmountSuccess: { color: COLORS.success },
  changeAmountDanger: { color: COLORS.danger },

  modalButtons: { flexDirection: "row", gap: 10 },
  modalCancelBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  modalCancelText: { color: COLORS.textLight, fontWeight: "700" },
  modalConfirmBtn: {
    flex: 2,
    backgroundColor: COLORS.primary,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
  },
  modalConfirmBtnDisabled: { backgroundColor: COLORS.textLight },
  modalConfirmText: { color: "#fff", fontWeight: "700" },
});
