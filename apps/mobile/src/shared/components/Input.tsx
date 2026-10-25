import React, { forwardRef, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { BottomSheetTextInput } from "@gorhom/bottom-sheet";
import { Ionicons } from "@expo/vector-icons";

import { colors, radius, spacing, typography } from "../../theme";

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  fullWidth?: boolean;
  width?: number;
  bottomSheetInput?: boolean;
}

export const Input = forwardRef<TextInput, InputProps>(function Input(
  {
    label,
    error,
    helperText,
    icon,
    style,
    onFocus,
    onBlur,
    secureTextEntry,
    fullWidth = true,
    width,
    bottomSheetInput = false,
    ...rest
  },
  ref,
) {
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

  // Use Gorhom's input inside a BottomSheet; otherwise use TextInput.
  const InputComponent = bottomSheetInput ? BottomSheetTextInput : TextInput;

  return (
    <View style={[styles.wrapper, fullWidth && styles.fullWidth, width !== undefined && { width }]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <Pressable style={[styles.pressable, fullWidth && styles.fullWidth, width !== undefined && { width }]}>
        <Animated.View
          style={[
            styles.container,
            fullWidth && styles.fullWidth,
            width !== undefined && { width },
            { borderColor },
            error && styles.containerError,
          ]}
        >
          {icon ? (
            <Ionicons
              name={icon}
              size={18}
              color={focused ? colors.primary : colors.textTertiary}
              style={styles.icon}
            />
          ) : null}

          <InputComponent
            ref={ref as React.Ref<TextInput>}
            placeholderTextColor={colors.textTertiary}
            style={[typography.body, styles.input, fullWidth && styles.inputFullWidth, style]}
            textAlignVertical="center"
            secureTextEntry={secureTextEntry && !secureVisible}
            onFocus={(event) => {
              setFocused(true);
              animateBorder(1);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              animateBorder(0);
              onBlur?.(event);
            }}
            {...rest}
          />

          {secureTextEntry ? (
            <Pressable hitSlop={8} onPress={() => setSecureVisible((previous) => !previous)}>
              <Ionicons
                name={secureVisible ? "eye-off-outline" : "eye-outline"}
                size={18}
                color={colors.textTertiary}
              />
            </Pressable>
          ) : null}
        </Animated.View>
      </Pressable>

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
});

Input.displayName = "Input";

const styles = StyleSheet.create({
  wrapper: {},
  fullWidth: {
    width: "100%",
  },
  pressable: {
    alignSelf: "flex-start",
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
    minHeight: 47,
    paddingHorizontal: 16,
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
    padding: 0,
    margin: 0,
    lineHeight: 15,
    color: colors.textPrimary,
    fontSize: typography.bodySmall.fontSize,
    fontWeight: "500",
    includeFontPadding: false,
  },
  inputFullWidth: {
    flex: 1,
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
