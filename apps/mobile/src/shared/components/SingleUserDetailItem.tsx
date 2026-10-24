import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";

import { colors, radius, typography } from "../../theme";

interface SingleUserDetailItemProps {
  userName: string;
  upiId: string;
  onPress?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const getInitials = (name: string) => {
  const words = name.trim().split(/\s+/);

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
};

export const SingleUserDetailItem = ({ userName, upiId, onPress }: SingleUserDetailItemProps) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withTiming(0.98, { duration: 100 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 150 });
      }}
      style={animatedStyle}
    >
      <View style={styles.card}>
        <View style={styles.userInfo}>
          <View style={styles.avatar}>
            <Text style={styles.initials}>{getInitials(userName)}</Text>
          </View>

          <View>
            <Text style={styles.userName}>{userName}</Text>
            <Text style={styles.upiId}>UPI ID: {upiId}</Text>
          </View>
        </View>

        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primaryBgLight,
  },

  initials: {
    ...typography.bodySmall,
    fontWeight: "700",
    color: colors.primary,
  },

  userName: {
    ...typography.bodySmall,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  upiId: {
    ...typography.caption,
    color: colors.textSecondary,
  },
});
