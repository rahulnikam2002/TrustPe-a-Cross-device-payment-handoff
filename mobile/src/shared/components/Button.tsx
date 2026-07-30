import React from "react";
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from "react-native";
import { colors, typography } from "../../theme";

type ButtonVariant = "primary" | "secondary" | "outline" | "danger";
type ButtonSize = "sm" | "md" | "lg";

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
}: ButtonProps) => {
  const variantStyle = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  const resolvedTextColor = textColor ?? variantStyle.textColor;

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

          // iOS
          shadowColor: "#000",
          shadowOffset: {
            width: 0,
            height: elevation / 2,
          },
          shadowOpacity: elevation === 0 ? 0 : 0.15,
          shadowRadius: elevation,
        },
        fullWidth ? styles.fullWidth : styles.autoWidth,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={resolvedTextColor} />
      ) : (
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
      )}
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

  pressed: {
    opacity: 0.85,
  },

  disabled: {
    opacity: 0.5,
  },
});
