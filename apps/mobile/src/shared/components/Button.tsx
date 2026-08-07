import React from "react";
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, typography } from "../../theme";

type ButtonVariant = "primary" | "secondary" | "outline" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";
type IconPosition = "left" | "right" | "extreme-left" | "extreme-right";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textColor?: string;
  elevation?: number;

  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: IconPosition;
  iconSize?: number;
  iconColor?: string;
}

const variantStyles = {
  primary: {
    backgroundColor: colors.primary,
    textColor: colors.white,
    borderColor: colors.primary,
  },
  secondary: {
    backgroundColor: colors.black,
    textColor: colors.textPrimary,
    borderColor: colors.border,
  },
  outline: {
    backgroundColor: "transparent",
    textColor: colors.primary,
    borderColor: colors.primary,
  },
  danger: {
    backgroundColor: colors.danger,
    textColor: colors.white,
    borderColor: colors.danger,
  },
  ghost: {
    backgroundColor: "transparent",
    textColor: colors.primary,
    borderColor: "transparent",
  },
};

const sizeStyles = {
  sm: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    textStyle: typography.caption,
  },
  md: {
    paddingVertical: 12,
    paddingHorizontal: 18,
    textStyle: typography.bodySmall,
  },
  lg: {
    paddingVertical: 16,
    paddingHorizontal: 22,
    textStyle: typography.body,
  },
};

export const Button = ({
  title,
  onPress,
  variant = "primary",
  size = "md",
  fullWidth = true,
  loading = false,
  disabled = false,
  style,
  textColor,
  elevation = 0,
  icon,
  iconPosition = "left",
  iconSize = 20,
  iconColor,
}: ButtonProps) => {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  const resolvedTextColor = textColor ?? variantStyle.textColor;

  const iconComponent = icon ? <Ionicons name={icon} size={iconSize} color={iconColor ?? resolvedTextColor} /> : null;

  const text = (
    <Text
      style={[
        sizeStyle.textStyle,
        styles.text,
        {
          color: resolvedTextColor,
        },
      ]}
    >
      {title}
    </Text>
  );

  const renderContent = () => {
    if (loading) {
      return <ActivityIndicator color={resolvedTextColor} />;
    }

    switch (iconPosition) {
      case "left":
        return (
          <View style={styles.inlineContainer}>
            {iconComponent && <View style={styles.leftSpacing}>{iconComponent}</View>}
            {text}
          </View>
        );

      case "right":
        return (
          <View style={styles.inlineContainer}>
            {text}
            {iconComponent && <View style={styles.rightSpacing}>{iconComponent}</View>}
          </View>
        );

      case "extreme-left":
        return (
          <View style={styles.extremeContainer}>
            <View style={styles.extremeSide}>{iconComponent}</View>

            <View style={styles.centerContent}>{text}</View>

            <View style={styles.extremeSide} />
          </View>
        );

      case "extreme-right":
        return (
          <View style={styles.extremeContainer}>
            <View style={styles.extremeSide} />

            <View style={styles.centerContent}>{text}</View>

            <View style={styles.extremeSide}>{iconComponent}</View>
          </View>
        );

      default:
        return text;
    }
  };

  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: variantStyle.backgroundColor,
          borderColor: variantStyle.borderColor,
          paddingVertical: sizeStyle.paddingVertical,
          paddingHorizontal: sizeStyle.paddingHorizontal,

          elevation,

          // Android
          ...(elevation > 0 && {
            elevation,
          }),

          // iOS
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: elevation / 2,
          },
          shadowOpacity: elevation > 0 ? 0.15 : 0,
          shadowRadius: elevation,
        },
        fullWidth ? styles.fullWidth : styles.autoWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {renderContent()}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  fullWidth: {
    width: "100%",
  },

  autoWidth: {
    alignSelf: "flex-start",
  },

  text: {
    fontWeight: "600",
  },

  inlineContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  leftSpacing: {
    marginRight: 8,
  },

  rightSpacing: {
    marginLeft: 8,
  },

  extremeContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
  },

  extremeSide: {
    width: 24,
    alignItems: "center",
    justifyContent: "center",
  },

  centerContent: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  pressed: {
    opacity: 0.85,
  },

  disabled: {
    opacity: 0.5,
  },
});
