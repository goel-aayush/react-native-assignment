import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useProductStore } from "../store/useProductStore";
import { COLORS, SPACING } from "../theme/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  ShoppingCart,
  Zap,
  ChevronLeft,
  Star,
  Package,
  Truck,
  ShieldCheck,
} from "lucide-react-native";
import {
  formatCurrency,
  formatRating,
  calculateOriginalPrice,
} from "../utils/formatters";

const { width } = Dimensions.get("window");

type DetailScreenProps = {
  route: RouteProp<RootStackParamList, "Detail">;
  navigation: any;
};

const DetailScreen = ({ route, navigation }: DetailScreenProps) => {
  const { id } = route.params;
  const { products } = useProductStore();
  const insets = useSafeAreaInsets();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Product details not found.</Text>
      </View>
    );
  }

  const originalPriceLabel = calculateOriginalPrice(
    product.price,
    product.discountPercentage
  );

  return (
    <View style={{ flex: 1, backgroundColor: COLORS.surface }}>
      <StatusBar barStyle="dark-content" />

      {/* Floating Back Button */}
      <TouchableOpacity
        style={[styles.backButton, { top: insets.top + 10 }]}
        onPress={() => navigation.goBack()}
      >
        <ChevronLeft size={24} color={COLORS.textPrimary} />
      </TouchableOpacity>

      <ScrollView
        style={styles.container}
        bounces={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 + insets.bottom }}
      >
        {/* Immersive Image Section */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: product.thumbnail }}
            style={styles.image}
            resizeMode="contain"
          />
        </View>

        <View style={styles.content}>
          {/* Brand and Category */}
          <View style={styles.brandRow}>
            <Text style={styles.brandText}>
              {product?.brand?.toUpperCase() ?? ""}
            </Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
          </View>

          <Text style={styles.title}>{product.title}</Text>

          {/* Pricing Row */}
          <View style={styles.priceRow}>
            <View>
              <Text style={styles.currentPrice}>
                {formatCurrency(product.price)}
              </Text>
              <View style={styles.discountRow}>
                <Text style={styles.originalPrice}>{originalPriceLabel}</Text>
                <Text style={styles.discountBadge}>
                  {Math.round(product.discountPercentage)}% OFF
                </Text>
              </View>
            </View>

            {/* Rating Pill */}
            <View style={styles.ratingPill}>
              <Star size={16} color="#FFB300" fill="#FFB300" />
              <Text style={styles.ratingText}>
                {formatRating(product.rating)}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Features Row */}
          <View style={styles.featureGrid}>
            <View style={styles.featureItem}>
              <Package size={20} color={COLORS.textSecondary} />
              <Text style={styles.featureValue}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
              </Text>
              <Text style={styles.featureLabel}>{product.stock} units</Text>
            </View>
            <View style={styles.featureItem}>
              <Truck size={20} color={COLORS.textSecondary} />
              <Text style={styles.featureValue}>Free Delivery</Text>
              <Text style={styles.featureLabel}>2-3 Days</Text>
            </View>
            <View style={styles.featureItem}>
              <ShieldCheck size={20} color={COLORS.textSecondary} />
              <Text style={styles.featureValue}>Original</Text>
              <Text style={styles.featureLabel}>Verified</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Bottom Bar */}
      <View
        style={[
          styles.bottomBar,
          { paddingBottom: insets.bottom || SPACING.m },
        ]}
      >
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => alert("Added")}
        >
          <ShoppingCart size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.buyButton}
          onPress={() => alert("Checkout")}
        >
          <Zap size={20} color="#FFF" />
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  backButton: {
    position: "absolute",
    left: 20,
    zIndex: 10,
    backgroundColor: "rgba(255,255,255,0.8)",
    padding: 8,
    borderRadius: 20,
  },
  imageContainer: {
    width: width,
    height: 400,
    backgroundColor: "#F9FAFB",
    justifyContent: "center",
    alignItems: "center",
  },
  image: { width: "80%", height: "80%" },
  content: {
    padding: SPACING.l,
    backgroundColor: COLORS.surface,
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  brandRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  brandText: {
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.textSecondary,
    letterSpacing: 1.5,
  },
  categoryBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    color: "#2D8A61",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: SPACING.m,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  currentPrice: {
    fontSize: 32,
    fontWeight: "900",
    color: COLORS.textPrimary,
  },
  discountRow: { flexDirection: "row", alignItems: "center", marginTop: 2 },
  originalPrice: {
    fontSize: 16,
    color: "#9E9E9E",
    textDecorationLine: "line-through",
    marginRight: 8,
  },
  discountBadge: { color: "#2D8A61", fontWeight: "700", fontSize: 14 },
  ratingPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8E1",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  ratingText: { marginLeft: 4, fontWeight: "700", color: "#FFB300" },
  divider: { height: 1, backgroundColor: "#F0F0F0", marginVertical: SPACING.l },
  featureGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: SPACING.l,
  },
  featureItem: {
    alignItems: "center",
    width: (width - 64) / 3,
  },
  featureValue: {
    fontSize: 13,
    fontWeight: "700",
    marginTop: 8,
    color: COLORS.textPrimary,
  },
  featureLabel: { fontSize: 11, color: COLORS.textSecondary, marginTop: 2 },
  sectionTitle: { fontSize: 18, fontWeight: "800", marginBottom: 8 },
  description: { fontSize: 15, color: COLORS.textSecondary, lineHeight: 22 },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: COLORS.surface,
    flexDirection: "row",
    paddingHorizontal: SPACING.m,
    paddingTop: SPACING.m,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  cartButton: {
    width: 54,
    height: 54,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.m,
  },
  buyButton: {
    flex: 1,
    flexDirection: "row",
    height: 54,
    backgroundColor: COLORS.primary,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  buyButtonText: {
    marginLeft: 8,
    color: "#FFF",
    fontWeight: "800",
    fontSize: 16,
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { color: COLORS.textSecondary, fontSize: 16 },
});

export default DetailScreen;
