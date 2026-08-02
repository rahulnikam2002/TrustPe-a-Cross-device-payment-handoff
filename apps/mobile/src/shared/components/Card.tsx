import React from "react";
import { Platform, Pressable, StyleSheet, View, ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { colors, radius, shadows, spacing } from "../../theme";

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  padded?: boolean;
  elevation?: "sm" | "md" | "lg" | "none";
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Card({ children, style, onPress, padded = true, elevation = "sm" }: CardProps) {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const cardStyle = [styles.base, padded && styles.padded, elevation !== "none" && shadows[elevation], style];
  // Android draws the elevation shadow as a solid rectangle that shows through translucent backgrounds without this
  const needsOffscreenAlphaCompositing = Platform.OS === "android" && elevation !== "none";

  if (!onPress) {
    return (
      <View style={cardStyle} needsOffscreenAlphaCompositing={needsOffscreenAlphaCompositing}>
        {children}
      </View>
    );
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withTiming(0.98, { duration: 100 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 150 });
      }}
      style={[cardStyle, animatedStyle]}
      needsOffscreenAlphaCompositing={needsOffscreenAlphaCompositing}
    >
      {children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    backgroundColor: "white",
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
  },
  padded: {
    padding: spacing.sm,
  },
});
