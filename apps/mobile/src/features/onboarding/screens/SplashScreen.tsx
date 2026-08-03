import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography } from "../../../theme";

export function SplashScreen() {
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.9);

  useEffect(() => {
    opacity.value = withTiming(1, { duration: 400 });
    scale.value = withTiming(1, { duration: 400 });
  }, [opacity, scale]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={[style]}>
        <View style={styles.logoTextMain}>
          <Text style={{ ...typography.logoTitle }}>Trust</Text>
          <Text style={{ ...typography.logoTitle, color: colors.primary }}>Pe</Text>
        </View>
        <Text style={{ ...typography.subhead, color: colors.textSecondary, fontWeight: "500", textAlign: "center" }}>
          Trusted Device | Secure Payments
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  logoTextMain: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
});
