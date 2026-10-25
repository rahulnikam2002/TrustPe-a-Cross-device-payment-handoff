import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { categoryOfPayment } from "@trustpe/types";

import { colors, radius, spacing, typography } from "../../../theme";
import { Button, Input } from "../../../shared/components";
import { iconColors, iconMapper } from "../../../shared/utils/iconMapper";
import { ActionListItem } from "../../../shared/components/ActionListItem";
import { Spacer } from "../../../shared/components/Spacer";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";

interface PaymentCategoryBottomSheetContentProps {
  category: categoryOfPayment | undefined;
  onChangeCategory: (category: categoryOfPayment) => void;
  onSave: () => void;
}

const PAYMENT_CATEGORIES: categoryOfPayment[] = [
  "Education",
  "Entertainment",
  "Fule",
  "Grocery Shop",
  "Healthcare",
  "Online Shopping",
  "Restaurant",
  "Travel",
  "Store",
  "Utilities",
  "Transport",
  "Banking",
  "Business",
  "Mobile Recharge",
  "Finance",
  "Shopping Mall",
  "Home Services",
  "Courier",
  "Bills",
  "Other",
];

const DOUBLE_TAP_DELAY = 300;

export const PaymentCategoryBottomSheetContent = ({
  category,
  onChangeCategory,
  onSave,
}: PaymentCategoryBottomSheetContentProps) => {
  const [selectedCategory, setSelectedCategory] = useState<categoryOfPayment | undefined>(category);

  const [search, setSearch] = useState("");

  const lastTapRef = useRef<{
    category: categoryOfPayment;
    timestamp: number;
  } | null>(null);

  useEffect(() => {
    setSelectedCategory(category);
  }, [category]);

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return PAYMENT_CATEGORIES;
    }

    return PAYMENT_CATEGORIES.filter((item) => item.toLowerCase().includes(query));
  }, [search]);

  const handleSave = () => {
    if (!selectedCategory) return;

    onChangeCategory(selectedCategory);
    onSave();
  };

  const handleCategoryPress = (item: categoryOfPayment) => {
    const now = Date.now();
    const lastTap = lastTapRef.current;

    const isDoubleTap = lastTap !== null && lastTap.category === item && now - lastTap.timestamp < DOUBLE_TAP_DELAY;

    if (isDoubleTap) {
      lastTapRef.current = null;

      setSelectedCategory(item);
      onChangeCategory(item);
      onSave();

      return;
    }

    lastTapRef.current = {
      category: item,
      timestamp: now,
    };

    setSelectedCategory(item);
  };

  return (
    <View style={styles.container}>
      <ActionListItem
        icon="briefcase-outline"
        title="Payment Category"
        subtitle="Choose a category to help your trusted device understand this payment."
        iconColor={iconColors("Business").color}
        iconBackgroundColor={iconColors("Business").backgroundColor}
      />

      {/* Search */}
      <View style={styles.searchContainer}>
        <Spacer size={10} />

        <Input
          bottomSheetInput
          icon="search-outline"
          placeholder="Search categories..."
          value={search}
          onChangeText={setSearch}
          returnKeyType="search"
          autoCorrect={false}
          autoCapitalize="none"
        />
      </View>

      {/* Categories */}
      <ScrollView
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryGrid}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {filteredCategories.map((item) => {
          const selected = selectedCategory === item;
          const icon = iconMapper(item);
          const iconStyle = iconColors(item);

          return (
            <Pressable
              key={item}
              accessibilityRole="radio"
              accessibilityLabel={item}
              accessibilityState={{ selected }}
              onPress={() => pressableClickWithVibration(() => handleCategoryPress(item))}
              style={({ pressed }) => [
                styles.categoryCard,
                selected && styles.categoryCardSelected,
                pressed && styles.categoryCardPressed,
              ]}
            >
              <View
                style={[
                  styles.categoryIcon,
                  {
                    backgroundColor: iconStyle.backgroundColor,
                  },
                ]}
              >
                <Ionicons name={icon} size={25} color={iconStyle.color} />
              </View>

              <Text numberOfLines={2} style={[styles.categoryLabel, selected && styles.categoryLabelSelected]}>
                {item}
              </Text>

              {selected && (
                <View style={styles.selectedIndicator}>
                  <Ionicons name="checkmark-circle" size={17} color={colors.primary} />
                </View>
              )}
            </Pressable>
          );
        })}

        {filteredCategories.length === 0 && (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={32} color={colors.textTertiary} />

            <Text style={styles.emptyTitle}>No categories found</Text>

            <Text style={styles.emptySubtitle}>Try searching with a different keyword.</Text>
          </View>
        )}
      </ScrollView>

      {/* Footer */}
      {filteredCategories.length !== 0 && (
        <View style={styles.footer}>
          <Button
            disabled={!selectedCategory}
            onPress={() => pressableClickWithVibration(() => handleSave())}
            variant="primary"
            title="Select Category"
            fullWidth
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minHeight: 0,
  },

  searchContainer: {
    position: "relative",
    marginBottom: spacing.lg,
  },

  clearSearch: {
    position: "absolute",
    right: spacing.md,
    top: 15,
    zIndex: 2,
  },

  categoryScroll: {
    flex: 1,
    padding: 10,
  },

  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    // justifyContent: "space-between",
    paddingBottom: spacing.md,
  },

  categoryCard: {
    width: "25%",
    paddingVertical: spacing.sm,
    borderRadius: radius.lg,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    position: "relative",
  },

  categoryCardSelected: {
    borderColor: colors.primary,
    borderWidth: 1,
    padding: spacing.sm,
  },

  categoryCardPressed: {
    opacity: 0.75,
  },

  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
  },

  categoryLabel: {
    ...typography.caption,
    color: colors.textPrimary,
    textAlign: "center",
    fontWeight: "500",
  },

  categoryLabelSelected: {
    color: colors.primary,
    fontWeight: "700",
  },

  selectedIndicator: {
    position: "absolute",
    top: 5,
    right: 5,
  },

  emptyState: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xl * 2,
  },

  emptyTitle: {
    ...typography.body,
    color: colors.textPrimary,
    fontWeight: "600",
  },

  emptySubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: "center",
  },

  footer: {
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },

  saveButton: {
    minHeight: 56,
    borderRadius: radius.lg,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing.lg,
  },

  saveButtonDisabled: {
    opacity: 0.5,
  },

  saveButtonPressed: {
    opacity: 0.85,
  },

  saveButtonText: {
    ...typography.body,
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
