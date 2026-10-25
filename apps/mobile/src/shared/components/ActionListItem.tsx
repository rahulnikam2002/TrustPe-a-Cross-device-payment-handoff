import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography } from "../../theme";
import { pressableClickWithVibration } from "../utils/clicks";
import React from "react";

type IoniconName = React.ComponentProps<typeof Ionicons>["name"];

interface ActionListItemProps {
  icon: IoniconName;
  title: string;
  subtitle?: string;
  optional?: boolean;
  onPress?: () => void;

  // Optional customization
  iconBackgroundColor?: string;
  iconColor?: string;
  showChevron?: boolean;
  disabled?: boolean;

  // Custom trailing element (overrides chevron)
  customIcon?: React.ReactNode;
}

export const ActionListItem = ({
  icon,
  title,
  subtitle,
  optional = false,
  onPress,
  iconBackgroundColor = colors.primaryLight,
  iconColor = colors.primary,
  showChevron = true,
  disabled = false,
  customIcon,
}: ActionListItemProps) => {
  const handlePress = () => {
    if (disabled || !onPress) return;

    pressableClickWithVibration(onPress);
  };

  return (
    <TouchableOpacity
      style={[styles.card, disabled && styles.disabled]}
      onPress={handlePress}
      disabled={disabled || !onPress}
      activeOpacity={0.7}
    >
      <View style={styles.content}>
        <View style={[styles.iconContainer, { backgroundColor: iconBackgroundColor }]}>
          <Ionicons name={icon} size={20} color={iconColor} />
        </View>

        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {title}
            </Text>

            {optional && <Text style={styles.optionalText}>(Optional)</Text>}
          </View>

          {subtitle ? (
            <Text style={styles.subtitle} numberOfLines={2}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      </View>

      {customIcon ? (
        <View style={styles.customIconContainer}>{customIcon}</View>
      ) : (
        showChevron &&
        onPress && (
          <View style={styles.chevronContainer}>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </View>
        )
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },

  content: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
  },

  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  textContainer: {
    flex: 1,
    justifyContent: "center",
    // gap: 1,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: 4,
  },

  title: {
    ...typography.body,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  optionalText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },

  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },

  chevronContainer: {
    marginLeft: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },

  customIconContainer: {
    marginLeft: spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },

  disabled: {
    opacity: 0.5,
  },
});
