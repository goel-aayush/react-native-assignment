import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { WifiOff } from "lucide-react-native";
import { COLORS, SPACING } from "../../theme/theme";

const { width } = Dimensions.get("window");

const OfflineNotice = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(true);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    // Subscribe to network state changes
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  // If connected, render nothing
  if (isConnected) return null;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        <WifiOff size={16} color={COLORS.white} />
        <Text style={styles.text}>No Internet Connection</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#E53935",
    width: width,
    position: "absolute",
    top: 0,
    zIndex: 1000,
  },
  content: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: SPACING.xs,
  },
  text: {
    color: COLORS.white,
    fontWeight: "700",
    fontSize: 12,
    marginLeft: SPACING.s,
  },
});

export default OfflineNotice;
