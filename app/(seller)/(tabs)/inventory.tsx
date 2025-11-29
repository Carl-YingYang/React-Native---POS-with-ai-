import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useProducts } from "../../../contexts/ProductContext";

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
  warning: "#F59E0B",
  danger: "#EF4444",
};

export default function InventoryScreen() {
  const router = useRouter();
  const { products } = useProducts();
  const [searchText, setSearchText] = useState("");
  const [filteredProducts, setFilteredProducts] = useState(products);
  const [activeFilter, setActiveFilter] = useState("All");

  // number formatter (0,000,000.00)
  const formatNumber = (num: number) =>
    new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(num);

  useEffect(() => {
    let filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(searchText.toLowerCase()) ||
        p.menuNumber.toLowerCase().includes(searchText.toLowerCase())
    );

    if (activeFilter === "Low Stock") {
      filtered = filtered.filter((p) => p.stock > 0 && p.stock < 10);
    } else if (activeFilter === "Out of Stock") {
      filtered = filtered.filter((p) => p.stock === 0);
    } else if (activeFilter === "In Stock") {
      filtered = filtered.filter((p) => p.stock >= 10);
    }

    setFilteredProducts(filtered);
  }, [searchText, products, activeFilter]);

  const inventoryStats = useMemo(() => {
    const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
    const totalItems = products.reduce((sum, p) => sum + p.stock, 0);
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock < 10).length;
    const outOfStockCount = products.filter((p) => p.stock === 0).length;

    return { totalValue, totalItems, lowStockCount, outOfStockCount };
  }, [products]);

  const filters = ["All", "In Stock", "Low Stock", "Out of Stock"];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Inventory</Text>
          <Text style={styles.headerSubtitle}>{products.length} products total</Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push("/(seller)/subscreens/add-product")}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={24} color={COLORS.card} />
        </TouchableOpacity>
      </View>

      {/* Stats Section */}
      <View style={styles.statsWrapper}>
        {/* Total Value (Full Width) */}
        <View style={[styles.statCard, styles.totalValueCard]}>
          <View style={styles.statIconLarge}>
            <Ionicons name="cash-outline" size={28} color={COLORS.primary} />
          </View>
          <View>
            <Text style={styles.statLabel}>Total Value</Text>
            <Text style={styles.statValueBig}>₱{formatNumber(inventoryStats.totalValue)}</Text>
          </View>
        </View>

        {/* 3 Sub Stats */}
        <View style={styles.subStatsRow}>
          {/* Items */}
          <View style={styles.subStatCard}>
            <Ionicons name="cube-outline" size={20} color={COLORS.accent} />
            <Text style={styles.subStatLabel}>Items</Text>
            <Text style={styles.subStatValue}>{formatNumber(inventoryStats.totalItems)}</Text>
          </View>

          {/* Low Stock */}
          <View style={styles.subStatCard}>
            <Ionicons name="alert-circle-outline" size={20} color={COLORS.warning} />
            <Text style={styles.subStatLabel}>Low</Text>
            <Text style={styles.subStatValue}>{formatNumber(inventoryStats.lowStockCount)}</Text>
          </View>

          {/* Out of Stock */}
          <View style={styles.subStatCard}>
            <Ionicons name="close-circle-outline" size={20} color={COLORS.danger} />
            <Text style={styles.subStatLabel}>Out</Text>
            <Text style={styles.subStatValue}>{formatNumber(inventoryStats.outOfStockCount)}</Text>
          </View>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={20} color={COLORS.muted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search products..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor={COLORS.muted}
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText("")}>
              <Ionicons name="close-circle" size={20} color={COLORS.muted} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter}
            style={[
              styles.filterTab,
              activeFilter === filter && styles.filterTabActive,
            ]}
            onPress={() => setActiveFilter(filter)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.filterText,
                activeFilter === filter && styles.filterTextActive,
              ]}
            >
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Product List */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.productCard}
            activeOpacity={0.7}
            onPress={() =>
              router.push({
                pathname: "/(seller)/subscreens/edit-product",
                params: {
                  id: item.id,
                  menuNumber: item.menuNumber,
                  name: item.name,
                  price: item.price.toString(),
                  stock: item.stock.toString(),
                },
              })
            }
          >
            <View style={styles.productImageContainer}>
              <Text style={styles.productEmoji}>{item.image || item.icon || "🍽️"}</Text>
            </View>

            <View style={styles.productDetails}>
              <View style={styles.productHeader}>
                <Text style={styles.productName} numberOfLines={1}>
                  {item.name || "Unknown Product"}
                </Text>
                <View
                  style={[
                    styles.stockBadge,
                    {
                      backgroundColor:
                        item.stock === 0
                          ? "#FEE2E2"
                          : item.stock < 10
                          ? "#FEF3C7"
                          : "#D1FAE5",
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.stockBadgeText,
                      {
                        color:
                          item.stock === 0
                            ? COLORS.danger
                            : item.stock < 10
                            ? COLORS.warning
                            : COLORS.success,
                      },
                    ]}
                  >
                    {item.stock === 0 ? "Out" : item.stock < 10 ? "Low" : "✓"}
                  </Text>
                </View>
              </View>

              <Text style={styles.productCode}>#{item.menuNumber || "N/A"}</Text>

              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>₱{formatNumber(item.price)}</Text>
                <Text style={styles.stockText}>
                  {item.stock === 0 ? "Out of stock" : `${item.stock} pcs`}
                </Text>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={20} color={COLORS.muted} />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="search-outline" size={48} color={COLORS.muted} />
            <Text style={styles.emptyText}>No products found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filter</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: COLORS.card,
  },
  headerTitle: { fontSize: 28, fontWeight: "700", color: COLORS.text, marginBottom: 4 },
  headerSubtitle: { fontSize: 14, color: COLORS.textSecondary },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  /** Stats Section */
  statsWrapper: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
  },
  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
  },
  totalValueCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: 16,
  },
  statIconLarge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center",
  },
  statLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: "500",
  },
  statValueBig: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.text,
  },
  subStatsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  subStatCard: {
    flex: 1,
    backgroundColor: COLORS.card,
    borderRadius: 12,
    alignItems: "center",
    paddingVertical: 12,
    elevation: 2,
  },
  subStatLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: "500",
    marginTop: 6,
  },
  subStatValue: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
    marginTop: 2,
  },

  searchContainer: { paddingHorizontal: 20, marginBottom: 16 },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    elevation: 2,
  },
  searchInput: { flex: 1, fontSize: 15, color: COLORS.text },
  filterContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    marginBottom: 16,
    gap: 8,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterTabActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText: { fontSize: 13, fontWeight: "600", color: COLORS.textSecondary },
  filterTextActive: { color: COLORS.card },

  list: { paddingHorizontal: 20, paddingBottom: 20 },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    elevation: 2,
  },
  productImageContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    marginRight: 14,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
  },
  productEmoji: { fontSize: 36 },
  productDetails: { flex: 1, gap: 4 },
  productHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  productName: { fontSize: 16, fontWeight: "600", color: COLORS.text, flex: 1 },
  stockBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    minWidth: 36,
    alignItems: "center",
  },
  stockBadgeText: { fontSize: 11, fontWeight: "700" },
  productCode: { fontSize: 12, color: COLORS.textSecondary },
  productFooter: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  productPrice: { fontSize: 16, fontWeight: "700", color: COLORS.primary },
  stockText: { fontSize: 12, fontWeight: "600", color: COLORS.textSecondary },
  emptyContainer: { alignItems: "center", justifyContent: "center", paddingVertical: 60, gap: 8 },
  emptyText: { fontSize: 18, fontWeight: "600", color: COLORS.text, marginTop: 16 },
  emptySubtext: { fontSize: 14, color: COLORS.textSecondary },
});
