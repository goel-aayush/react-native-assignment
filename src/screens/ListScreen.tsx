import React, { useEffect, useState, useMemo, useRef } from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TextInput,
  Text,
  Button,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useProductStore } from "../store/useProductStore";
import ProductCard from "../components/product/ProductCard";
import { ProductSkeleton } from "../components/common/SkeletonLoader";
import { COLORS, SPACING } from "../theme/theme";
import { Search, ArrowUp, X, ShoppingCart } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Product } from "../types/product";
import { useDebounce } from "../hooks/useDebounce";
import { useRefresh } from "../hooks/useRefresh";
import CategoryFilter from "../components/common/CategoryFilter";

const ListScreen = ({ navigation }: any) => {
  const {
    products,
    isLoading,
    isFetchingNextPage,
    error,
    fetchProducts,
    loadCachedData,
    categories,
    selectedCategory,
    fetchCategories,
    setSelectedCategory,
  } = useProductStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [showFab, setShowFab] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const debouncedSearch = useDebounce(searchQuery, 300);
  const { refreshing, onRefresh } = useRefresh(() => fetchProducts(true));

  useEffect(() => {
    loadCachedData();
    fetchProducts(true);
    fetchCategories();
  }, []);

  const handleLoadMore = () => {
    fetchProducts(false);
  };

  const handleSelectCategory = (categorySlug: string | null) => {
    setSelectedCategory(categorySlug);
    setSearchQuery("");
  };

  const filteredProducts = useMemo(() => {
    if (!debouncedSearch) return products;

    return products.filter((p) =>
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [debouncedSearch, products]);

  const handlePress = React.useCallback(
    (item: Product) => {
      navigation.navigate("Detail", { id: item.id, title: item.title });
    },
    [navigation]
  );

  const scrollToTop = () => {
    flatListRef.current?.scrollToOffset({ offset: 0, animated: true });
  };

  // Reusable Header Component to keep main UI clean
  const ListHeader = useMemo(
    () => (
      <View style={styles.headerWrapper}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>Product Explorer</Text>
          <TouchableOpacity style={styles.iconButton}>
            <ShoppingCart size={24} color={COLORS.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Search size={20} color={COLORS.textSecondary} />
          <TextInput
            placeholder={
              selectedCategory
                ? `Search in ${selectedCategory}...`
                : "Search products..."
            }
            style={styles.searchInput}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={COLORS.textSecondary}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <X size={20} color={COLORS.textSecondary} />
            </TouchableOpacity>
          )}
        </View>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />
      </View>
    ),
    [searchQuery, selectedCategory, categories]
  );

  // INITIAL LOADING STATE
  if (isLoading && products.length === 0 && !refreshing) {
    return (
      <SafeAreaView style={styles.safeArea}>
        {ListHeader}
        <View style={styles.container}>
          {[1, 2, 3, 4, 5].map((i) => (
            <ProductSkeleton key={i} />
          ))}
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <FlatList
          ref={flatListRef}
          data={filteredProducts}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          contentContainerStyle={styles.listContent}
          onScroll={(e) => setShowFab(e.nativeEvent.contentOffset.y > 300)}
          ListHeaderComponent={ListHeader} 
          renderItem={({ item }) => (
            <ProductCard item={item} onPress={handlePress} />
          )}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            isFetchingNextPage ? (
              <View style={styles.footerLoader}>
                <ActivityIndicator size="small" color={COLORS.primary} />
              </View>
            ) : null
          }
          ListEmptyComponent={
            <View style={styles.center}>
              <Text style={styles.emptyText}>
                {error ? error : "No items match."}
              </Text>
              {error && (
                <View style={{ marginTop: SPACING.m }}>
                  <Button
                    title="Retry"
                    onPress={() => fetchProducts(true)}
                    color={COLORS.primary}
                  />
                </View>
              )}
            </View>
          }
          refreshing={refreshing}
          onRefresh={onRefresh}
        />

        {showFab && (
          <TouchableOpacity
            style={styles.fab}
            onPress={scrollToTop}
            activeOpacity={0.8}
          >
            <ArrowUp color="#FFF" size={24} />
          </TouchableOpacity>
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: COLORS.background },
  container: { flex: 1 },
  headerWrapper: {
    backgroundColor: COLORS.background,
    paddingBottom: SPACING.s,
  },
  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.m,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  iconButton: {
    padding: SPACING.xs,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SPACING.l,
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    marginHorizontal: SPACING.m,
    marginBottom: SPACING.s, 
    paddingHorizontal: SPACING.m,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 54,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    height: "100%",
    marginLeft: SPACING.s,
    fontSize: 16,
    color: COLORS.textPrimary,
  },
  listContent: { paddingBottom: 100 },
  footerLoader: { paddingVertical: SPACING.m, alignItems: "center" },
  emptyText: {
    color: COLORS.textSecondary,
    fontSize: 16,
    marginTop: SPACING.xl,
    textAlign: "center",
  },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 30,
    backgroundColor: COLORS.primary,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
});

export default ListScreen;
