// src/components/common/CategoryFilter.tsx
import React from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Category } from "../../types/product";
import { COLORS, SPACING } from "../../theme/theme";

interface Props {
  categories: Category[];
  selectedCategory: string | null;
  onSelectCategory: (categorySlug: string | null) => void;
}

const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: Props) => {
  // Add All option to the beginning of the list
  const data = [{ slug: null, name: "All" }, ...categories];

  const renderItem = ({
    item,
  }: {
    item: { slug: string | null; name: string };
  }) => {
    const isSelected = item.slug === selectedCategory;
    return (
      <TouchableOpacity
        style={[styles.categoryItem, isSelected && styles.selectedCategoryItem]}
        onPress={() => onSelectCategory(item.slug)}
      >
        {/* Ensuring the string is inside <Text> */}
        <Text
          style={[
            styles.categoryText,
            isSelected && styles.selectedCategoryText,
          ]}
        >
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => `cat-${item.slug || "default-all"}`}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: SPACING.s,
    backgroundColor: COLORS.surface,
  },
  listContent: {
    paddingHorizontal: SPACING.m,
  },
  categoryItem: {
    paddingHorizontal: SPACING.m,
    paddingVertical: SPACING.s,
    backgroundColor: COLORS.background,
    borderRadius: 20,
    marginRight: SPACING.s,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selectedCategoryItem: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  categoryText: {
    color: COLORS.textPrimary,
    fontWeight: "600",
    textTransform: "capitalize",
  },
  selectedCategoryText: {
    color: COLORS.white,
  },
});

export default CategoryFilter;
