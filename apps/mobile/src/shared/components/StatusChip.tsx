import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, radius, spacing } from "../../theme";

export type StatusChipStatus =
  | "Pending"
  | "Delivered"
  | "Approved"
  | "Opened"
  | "Rejected"
  | "Expired"
  | "Cancelled"
  | "PRIMARY"
  | "PAYMENT"
  | string;

interface StatusChipConfig {
  label: string;
  bg: string;
  fg: string;
  dot: string;
}

const CONFIG: Record<StatusChipStatus, StatusChipConfig> = {
  Pending: { label: "Pending", bg: colors.warningLight, fg: colors.warning, dot: colors.warning },
  Delivered: { label: "Pending", bg: colors.warningLight, fg: colors.warning, dot: colors.warning },
  Approved: { label: "Approved", bg: colors.successLight, fg: colors.success, dot: colors.success },
  Opened: { label: "Approved", bg: colors.successLight, fg: colors.success, dot: colors.success },
  Rejected: { label: "Rejected", bg: colors.dangerLight, fg: colors.danger, dot: colors.danger },
  Expired: { label: "Expired", bg: colors.neutralLight, fg: colors.textSecondary, dot: colors.textTertiary },
  Cancelled: { label: "Cancelled", bg: colors.neutralLight, fg: colors.textSecondary, dot: colors.textTertiary },
  PRIMARY: { label: "Primary", bg: colors.primaryLight, fg: colors.primary, dot: colors.primary },
  PAYMENT: { label: "Payment", bg: colors.successLight, fg: colors.success, dot: colors.success },
};

interface StatusChipProps {
  status: StatusChipStatus;
  size?: "sm" | "md";
  showDot?: boolean;
  customText?: string;

  // Optional new props
  onPress?: () => void;
  backgroundColor?: string;
  textColor?: string;
}

export function StatusChip({
  status,
  size = "md",
  showDot = true,
  customText,
  onPress,
  backgroundColor,
  textColor,
}: StatusChipProps) {
  const config = CONFIG[status as StatusChipStatus] ?? {
    label: status,
    bg: colors.neutralLight,
    fg: colors.textSecondary,
    dot: colors.textTertiary,
  };

  const chipStyle = [styles.chip, { backgroundColor: backgroundColor ?? config.bg }, size === "sm" && styles.chipSm];

  const labelStyle = [styles.label, { color: textColor ?? config.fg }, size === "sm" && styles.labelSm];

  const content = (
    <>
      {showDot && <View style={[styles.dot, { backgroundColor: config.dot }]} />}
      <Text style={labelStyle}>{customText ?? config.label}</Text>
    </>
  );

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={chipStyle} accessibilityRole="button">
        {content}
      </Pressable>
    );
  }

  return <View style={chipStyle}>{content}</View>;
}

interface BadgeProps {
  label: string;
  color?: string;
  backgroundColor?: string;
}

export function Badge({ label, color = colors.primary, backgroundColor = colors.primaryLight }: BadgeProps) {
  return (
    <View style={[styles.badge, { backgroundColor }]}>
      <Text style={[styles.badgeLabel, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: spacing.sm,
    paddingVertical: 6,
    borderRadius: radius.full,
    gap: 6,
  },
  chipSm: {
    paddingHorizontal: spacing.xs,
    paddingVertical: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
  },
  labelSm: {
    fontSize: 10,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.full,
    alignSelf: "flex-start",
  },
  badgeLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
});
