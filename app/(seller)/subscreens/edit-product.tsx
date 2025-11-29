import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useProducts } from "../../../contexts/ProductContext";

const THEME_COLOR = "#1E3A8A";
const BG_COLOR = "#F4F8FB";
const CARD_BG = "#FFFFFF";
const TEXT_DARK = "#1E293B";

// ✅ Emoji options
const EMOJI_OPTIONS = ["🍗", "🍖", "🍨", "🥩", "🍛", "🍜", "🍲", "🍱", "🥘", "🍝"];

export default function EditProductScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { updateProduct, deleteProduct, products } = useProducts();

  // ✅ Find current product to get emoji
  const currentProduct = products.find(p => p.id === params.id);

  const [productName, setProductName] = useState(params.name as string || "");
  const [menuNumber, setMenuNumber] = useState(params.menuNumber as string || "");
  const [price, setPrice] = useState(params.price as string || "");
  const [stock, setStock] = useState(params.stock as string || "");
  const [selectedEmoji, setSelectedEmoji] = useState(currentProduct?.image || "🍗");

  const handleUpdate = () => {
    if (!productName || !menuNumber || !price || !stock) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    updateProduct(params.id as string, {
      menuNumber,
      name: productName,
      price: parseFloat(price),
      stock: parseInt(stock),
      image: selectedEmoji, // ✅ Update emoji
      icon: selectedEmoji,
    });

    Alert.alert("Success", "Product updated successfully!");
    router.back();
  };

  const handleDelete = () => {
    Alert.alert(
      "Delete Product",
      "Are you sure you want to delete this product?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            deleteProduct(params.id as string);
            Alert.alert("Deleted", "Product removed successfully!");
            router.back();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={BG_COLOR} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* ✅ Emoji Picker */}
        <Text style={styles.label}>Product Icon</Text>
        <View style={styles.emojiContainer}>
          {EMOJI_OPTIONS.map((emoji) => (
            <TouchableOpacity
              key={emoji}
              style={[
                styles.emojiButton,
                selectedEmoji === emoji && styles.emojiButtonSelected,
              ]}
              onPress={() => setSelectedEmoji(emoji)}
            >
              <Text style={styles.emojiText}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Menu Number</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. A106"
          placeholderTextColor="#999"
          value={menuNumber}
          onChangeText={setMenuNumber}
        />

        <Text style={styles.label}>Product Name</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Fresh Salmon"
          placeholderTextColor="#999"
          value={productName}
          onChangeText={setProductName}
        />

        <Text style={styles.label}>Price (₱)</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 250"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={price}
          onChangeText={setPrice}
        />

        <Text style={styles.label}>Stock Quantity</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 20"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={stock}
          onChangeText={setStock}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleUpdate}>
          <Text style={styles.saveButtonText}>Update Product</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
          <Text style={styles.deleteButtonText}>Delete Product</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
    
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: BG_COLOR },
  headerTitle: { fontSize: 18, fontWeight: "700", color: TEXT_DARK },
  content: { padding: 20 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: TEXT_DARK,
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: CARD_BG,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    fontSize: 15,
    color: TEXT_DARK,
  },
  // ✅ Emoji picker styles
  emojiContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 10,
  },
  emojiButton: {
    width: 50,
    height: 50,
    backgroundColor: CARD_BG,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#E0E0E0",
    justifyContent: "center",
    alignItems: "center",
  },
  emojiButtonSelected: {
    borderColor: THEME_COLOR,
    backgroundColor: "#E0F2FE",
  },
  emojiText: {
    fontSize: 28,
  },
  saveButton: {
    backgroundColor: THEME_COLOR,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 30,
  },
  saveButtonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  deleteButton: {
    backgroundColor: "#FEE2E2",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#EF4444",
  },
  deleteButtonText: { color: "#EF4444", fontSize: 16, fontWeight: "700" },
});