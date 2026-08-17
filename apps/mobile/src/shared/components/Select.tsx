import React, { useEffect, useRef, useState } from "react";
import { Animated, Dimensions, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "../../theme";

export interface SelectOption<T = string> {
  label: string;
  value: T;
}

interface SelectProps<T = string> {
  label?: string;
  value?: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;

  placeholder?: string;
  error?: string;
  helperText?: string;

  icon?: keyof typeof Ionicons.glyphMap;

  disabled?: boolean;

  fullWidth?: boolean;
  width?: number;
}

const DROPDOWN_MAX_HEIGHT = 220;
const DROPDOWN_GAP = 4;

export function Select<T = string>({
  label,
  value,
  options,
  onChange,
  placeholder = "Select an option",
  error,
  helperText,
  icon,
  disabled = false,
  fullWidth = true,
  width,
}: SelectProps<T>) {
  const [open, setOpen] = useState(false);

  const [dropdownPosition, setDropdownPosition] = useState({
    top: 0,
    left: 0,
    width: 0,
    maxHeight: DROPDOWN_MAX_HEIGHT,
  });

  const [dropdownAbove, setDropdownAbove] = useState(false);

  const [focused, setFocused] = useState(false);

  const borderAnim = useRef(new Animated.Value(0)).current;
  const triggerRef = useRef<View>(null);

  const selectedOption = options.find((option) => option.value === value);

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

  useEffect(() => {
    if (open) {
      setFocused(true);
      animateBorder(1);
    } else {
      setFocused(false);
      animateBorder(0);
    }
  }, [open, error]);

  /**
   * Measure the select trigger relative to the screen.
   *
   * Because the dropdown is rendered inside a Modal, it is no longer
   * affected by the parent's ScrollView.
   */
  const measureDropdown = () => {
    requestAnimationFrame(() => {
      triggerRef.current?.measureInWindow((x, y, measuredWidth, height) => {
        const { height: screenHeight, width: screenWidth } = Dimensions.get("window");

        const spaceBelow = screenHeight - (y + height);
        const spaceAbove = y;

        const shouldOpenAbove = spaceBelow < 180 && spaceAbove > spaceBelow;

        const availableSpace = shouldOpenAbove ? spaceAbove - DROPDOWN_GAP : spaceBelow - DROPDOWN_GAP;

        const maxHeight = Math.max(100, Math.min(DROPDOWN_MAX_HEIGHT, availableSpace));

        let left = x;

        /**
         * Prevent the dropdown from going outside the screen.
         */
        if (left + measuredWidth > screenWidth) {
          left = screenWidth - measuredWidth - spacing.sm;
        }

        if (left < spacing.sm) {
          left = spacing.sm;
        }

        setDropdownAbove(shouldOpenAbove);

        setDropdownPosition({
          top: shouldOpenAbove ? y - maxHeight - DROPDOWN_GAP : y + height + DROPDOWN_GAP,
          left,
          width: measuredWidth,
          maxHeight,
        });
      });
    });
  };

  const openDropdown = () => {
    if (disabled) {
      return;
    }

    measureDropdown();
    setOpen(true);
  };

  const closeDropdown = () => {
    setOpen(false);
  };

  const handlePress = () => {
    if (disabled) {
      return;
    }

    if (open) {
      closeDropdown();
    } else {
      openDropdown();
    }
  };

  const handleSelect = (option: SelectOption<T>) => {
    onChange(option.value);
    closeDropdown();
  };

  /**
   * Recalculate the position when the modal opens.
   *
   * This is useful when the parent ScrollView has changed position
   * before opening the dropdown.
   */
  useEffect(() => {
    if (!open) {
      return;
    }

    measureDropdown();
  }, [open]);

  return (
    <View style={[styles.wrapper, fullWidth && styles.fullWidth, width !== undefined && { width }]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}

      <View style={styles.selectWrapper}>
        <View ref={triggerRef} collapsable={false}>
          <Pressable
            onPress={handlePress}
            disabled={disabled}
            style={[styles.pressable, fullWidth && styles.fullWidth, width !== undefined && { width }]}
          >
            <Animated.View
              style={[
                styles.container,
                fullWidth && styles.fullWidth,
                width !== undefined && { width },
                { borderColor },
                error && styles.containerError,
                disabled && styles.containerDisabled,
              ]}
            >
              {icon ? (
                <Ionicons
                  name={icon}
                  size={18}
                  color={disabled ? colors.textTertiary : focused ? colors.primary : colors.textTertiary}
                  style={styles.icon}
                />
              ) : null}

              <Text
                numberOfLines={1}
                style={[
                  typography.body,
                  styles.value,
                  !selectedOption && styles.placeholder,
                  disabled && styles.disabledText,
                ]}
              >
                {selectedOption?.label ?? placeholder}
              </Text>

              <Ionicons name={open ? "chevron-up" : "chevron-down"} size={18} color={colors.textTertiary} />
            </Animated.View>
          </Pressable>
        </View>

        <Modal visible={open} transparent animationType="none" onRequestClose={closeDropdown} statusBarTranslucent>
          <View style={styles.modalContainer}>
            {/* Outside press area */}
            <Pressable style={StyleSheet.absoluteFill} onPress={closeDropdown} />

            <View
              style={[
                styles.dropdown,
                {
                  top: dropdownPosition.top,
                  left: dropdownPosition.left,
                  width: dropdownPosition.width,
                  maxHeight: dropdownPosition.maxHeight,
                },
                dropdownAbove && styles.dropdownAbove,
              ]}
            >
              <ScrollView
                style={styles.optionsList}
                contentContainerStyle={styles.optionsContent}
                showsVerticalScrollIndicator={false}
                nestedScrollEnabled
                keyboardShouldPersistTaps="handled"
                bounces={false}
              >
                {options.map((option) => {
                  const isSelected = option.value === value;

                  return (
                    <Pressable
                      key={String(option.value)}
                      onPress={() => handleSelect(option)}
                      style={({ pressed }) => [
                        styles.option,
                        pressed && styles.optionPressed,
                        isSelected && styles.optionSelected,
                      ]}
                    >
                      <Text numberOfLines={1} style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                        {option.label}
                      </Text>

                      {isSelected ? <Ionicons name="checkmark" size={18} color={colors.primary} /> : null}
                    </Pressable>
                  );
                })}

                {options.length === 0 ? (
                  <View style={styles.emptyContainer}>
                    <Text style={styles.emptyText}>No options available</Text>
                  </View>
                ) : null}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>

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
    position: "relative",
  },

  fullWidth: {
    width: "100%",
  },

  selectWrapper: {
    position: "relative",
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
    // backgroundColor: colors.background,
  },

  containerError: {
    backgroundColor: colors.dangerLight,
  },

  containerDisabled: {
    opacity: 0.6,
  },

  icon: {
    marginRight: spacing.xxs,
    alignSelf: "center",
  },

  value: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: typography.bodySmall.fontSize,
    fontWeight: "500",
  },

  placeholder: {
    color: colors.textTertiary,
  },

  disabledText: {
    color: colors.textTertiary,
  },

  /**
   * Modal overlay.
   *
   * The important part is that this is outside the parent's
   * ScrollView hierarchy.
   */
  modalContainer: {
    flex: 1,
  },

  dropdown: {
    position: "absolute",

    backgroundColor: colors.white,

    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,

    overflow: "hidden",

    elevation: 8,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 10,
  },

  dropdownAbove: {
    // Kept as a separate style so the direction can
    // be customized later if required.
  },

  optionsList: {
    width: "100%",
  },

  optionsContent: {
    paddingVertical: 4,
  },

  option: {
    minHeight: 40,

    paddingHorizontal: 16,
    paddingVertical: 12,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    gap: spacing.sm,
  },

  optionPressed: {
    backgroundColor: colors.neutralLight,
  },

  optionSelected: {
    backgroundColor: colors.primaryLight,
  },

  optionText: {
    flex: 1,

    color: colors.textPrimary,
    fontSize: typography.bodySmall.fontSize,
    fontWeight: "500",
  },

  optionTextSelected: {
    color: colors.primary,
    fontWeight: "600",
  },

  emptyContainer: {
    paddingVertical: spacing.md,
    alignItems: "center",
  },

  emptyText: {
    color: colors.textTertiary,
    fontSize: 12,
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
