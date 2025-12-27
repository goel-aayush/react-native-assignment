import React from "react";
import { TouchableOpacity, Text, StyleSheet, View, Image } from "react-native";
import { Product } from "../../types/product";
import { COLORS, SPACING, SHADOWS } from "../../theme/theme";
import {
  formatCurrency,
  formatRating,
  calculateOriginalPrice,
} from "../../utils/formatters";
import { Plus, Star } from "lucide-react-native";

interface Props {
  item: Product;
  onPress: (item: Product) => void;
}

const ProductCard = ({ item, onPress }: Props) => {
  const originalPrice = calculateOriginalPrice(
    item.price,
    item.discountPercentage
  );

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(item)}
      activeOpacity={0.8}
    >
      {/* Left Column: Image Container */}
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.thumbnail }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      {/* Right Column: Details */}
      <View style={styles.detailsContainer}>
        <View>
          <Text style={styles.brand} numberOfLines={1}>
            {item.brand}
          </Text>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>

          <View style={styles.metaRow}>
            {/* Rating with Star Icon */}
            <View style={styles.ratingRow}>
              <Star size={12} color={COLORS.warning} fill={COLORS.warning} />
              <Text style={styles.ratingText}>{formatRating(item.rating)}</Text>
            </View>

            <View style={styles.divider} />

            {/* Subtle Category Badge */}
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>{item.category}</Text>
            </View>
          </View>
        </View>

        {/* Bottom Section: Pricing & Action */}
        <View style={styles.footer}>
          <View>
            <View style={styles.priceRow}>
              <Text style={styles.currentPrice}>
                {formatCurrency(item.price)}
              </Text>
              <Text style={styles.discountBadge}>
                -{Math.round(item.discountPercentage)}%
              </Text>
            </View>
            <Text style={styles.originalPrice}>{originalPrice}</Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => console.log("Added")}
          >
            <Plus size={20} color={COLORS.white} strokeWidth={3} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginHorizontal: SPACING.m,
    marginVertical: SPACING.s,
    padding: SPACING.s,
    ...SHADOWS.light,
  },
  imageContainer: {
    width: 110,
    height: 120,
    backgroundColor: "#F3F4F6",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: "85%",
    height: "85%",
  },
  detailsContainer: {
    flex: 1,
    paddingLeft: SPACING.m,
    justifyContent: "space-between",
    paddingVertical: SPACING.xs,
  },
  brand: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: COLORS.textTertiary,
    marginBottom: 2,
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: COLORS.textPrimary,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: SPACING.s,
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textPrimary,
  },
  divider: {
    width: 1,
    height: 12,
    backgroundColor: COLORS.border,
    marginHorizontal: SPACING.s,
  },
  categoryBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  categoryText: {
    color: COLORS.success,
    fontSize: 10,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: "800",
    color: COLORS.textPrimary,
  },
  discountBadge: {
    marginLeft: 6,
    fontSize: 12,
    fontWeight: "700",
    color: COLORS.success,
  },
  originalPrice: {
    fontSize: 12,
    color: COLORS.textTertiary,
    textDecorationLine: "line-through",
  },
  addButton: {
    backgroundColor: COLORS.primary,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    elevation: 3,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
});

export default React.memo(ProductCard);
