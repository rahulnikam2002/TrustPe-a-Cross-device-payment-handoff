import React, { useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "../../theme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function Input({
  label,
  error,
  helperText,
  icon,
  style,
  onFocus,
  onBlur,
  secureTextEntry,
  ...rest
}: InputProps) {
  const [focused, setFocused] = useState(false);
  const [secureVisible, setSecureVisible] = useState(false);
  const borderAnim = useRef(new Animated.Value(0)).current;

  const animateBorder = (toValue: number) => {
    Animated.timing(borderAnim, {
      toValue,
      duration: 160,
      useNativeDriver: false,
    }).start();
  };

  const borderColor = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.neutralLight, error ? colors.danger : colors.primary],
  });

  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Animated.View style={[styles.container, { borderColor }, error && styles.containerError]}>
        {icon && (
          <Ionicons name={icon} size={18} color={focused ? colors.primary : colors.textTertiary} style={styles.icon} />
        )}
        <TextInput
          placeholderTextColor={colors.textTertiary}
          style={[typography.body, styles.input, style]}
          textAlignVertical="center"
          secureTextEntry={secureTextEntry && !secureVisible}
          onFocus={(e) => {
            setFocused(true);
            animateBorder(1);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            animateBorder(0);
            onBlur?.(e);
          }}
          {...rest}
        />
        {secureTextEntry ? (
          <Pressable hitSlop={8} onPress={() => setSecureVisible((prev) => !prev)}>
            <Ionicons name={secureVisible ? "eye-off-outline" : "eye-outline"} size={18} color={colors.textTertiary} />
          </Pressable>
        ) : null}
      </Animated.View>
      {error ? (
        <View style={styles.messageRow}>
          <Ionicons name="alert-circle" size={13} color={colors.danger} />
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : helperText ? (
        <Text style={styles.helper}>{helperText}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    // marginBottom: spacing.md,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.4,
    marginBottom: spacing.xs,
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    height: 47,
    paddingHorizontal: 16,
    // backgroundColor: colors.neutralLight,
    gap: spacing.xs,
  },
  containerError: {
    backgroundColor: colors.dangerLight,
  },
  icon: {
    marginRight: spacing.xxs,
    alignSelf: "center",
  },
  input: {
    flex: 1,
    padding: 0,
    margin: 0,
    lineHeight: 15,
    color: colors.textPrimary,
    fontSize: typography.bodySmall.fontSize,
    fontWeight: "500",
    includeFontPadding: false,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xxs,
    marginTop: spacing.xxs,
  },
  error: {
    fontSize: 12,
    color: colors.danger,
    fontWeight: "500",
  },
  helper: {
    fontSize: 12,
    color: colors.textTertiary,
    marginTop: spacing.xxs,
  },
});
