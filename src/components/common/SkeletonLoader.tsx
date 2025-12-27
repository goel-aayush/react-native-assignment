// src/components/common/SkeletonLoader.tsx
import React from "react";
import { View, StyleSheet } from "react-native";
import { MotiView } from "moti";
import { Skeleton } from "moti/skeleton";
import { SPACING } from "../../theme/theme";

export const ProductSkeleton = () => (
  <View style={styles.container}>
    <Skeleton colorMode="light" width={"100%"} height={80} radius={12} />
    <View style={{ height: SPACING.m }} />
  </View>
);

const styles = StyleSheet.create({
  container: { paddingHorizontal: SPACING.m, marginVertical: SPACING.s },
});
