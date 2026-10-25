import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useCallback, useRef, useState } from "react";

import { ScreenHeader } from "../../../shared/components/ScreenHeader";
import { Button, Card, SectionHeader, StatusChip, BottomSheet, BottomSheetHandle } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";
import { MerchantInfoCard } from "../../../shared/components/MerchantnInfoCard";
import { DividerWithText } from "../../../shared/components/DividerWithText";
import { ActionListItem } from "../../../shared/components/ActionListItem";

import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { iconColors, iconMapper } from "../../../shared/utils/iconMapper";
import { validateAmount } from "../../../shared/utils/validate";

import { useGetPairedDeviceInformation } from "../../devices/hooks/useGetPairedDeviceInformation";
import { useSendPaymentRequest } from "../hooks/usePayment";

import { useDeviceStore } from "../../../shared/store/deviceStore";
import { toast } from "../../../shared/store/toastStore";
import { PAYMENT_CONFIG } from "../../../shared/services/storage/constants";

import { colors, radius, spacing, typography } from "../../../theme";

import type { IPaymentRequestPendingScreenData, UpiPaymentData } from "../../../types";
import type { categoryOfPayment, SendPaymentRequestDto } from "@trustpe/types";

import { PaymentNoteBottomSheetContent } from "../components/PaymentNoteBottomSheetContent";
import { PaymentCategoryBottomSheetContent } from "../components/PaymentCategoryBottomSheetContent";

type PaymentDetailsRouteParams = {
  PaymentDetails: {
    upiData: UpiPaymentData;
  };
  PaymentRequestPending: IPaymentRequestPendingScreenData;
};

type PaymentDetailsNavigation = NativeStackNavigationProp<PaymentDetailsRouteParams, "PaymentDetails">;

const MAX_AMOUNT = 100000;

type AdditionalAction = {
  id: string;
  title: string;
  subtitle?: string;
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  backgroundColor: string;
  onPress?: () => void;
};

const getAdditionalActions = ({
  paymentNote,
  onAddNote,
  category,
  onSelectCategory,
}: {
  paymentNote: string;
  onAddNote: () => void;
  category: categoryOfPayment | undefined;
  onSelectCategory: () => void;
}): AdditionalAction[] => {
  // Derive the category icon and colors from the selected category.
  const categoryIcon = category ? iconMapper(category) : "pricetag-outline";

  const categoryColors = category ? iconColors(category) : iconColors("Business");

  return [
    {
      id: "note",
      icon: "document-text-outline",
      title: "Add Note",
      subtitle: paymentNote || "Add a note for this payment",
      iconColor: iconColors("Courier").color,
      backgroundColor: iconColors("Courier").backgroundColor,
      onPress: onAddNote,
    },
    {
      id: "category",
      icon: categoryIcon,
      title: "Payment Category",
      subtitle: category || "Choose a payment category",
      iconColor: categoryColors.color,
      backgroundColor: categoryColors.backgroundColor,
      onPress: onSelectCategory,
    },
  ];
};

export const PaymentDetailsScreen = () => {
  const navigation = useNavigation<PaymentDetailsNavigation>();

  const route = useRoute<RouteProp<PaymentDetailsRouteParams, "PaymentDetails">>();

  const { upiData } = route.params;

  const merchantInfo = {
    merchantName: upiData.merchantName,
    merchantUpiId: upiData.upiId,
    amount: String(upiData.amount ?? ""),
  };

  const [amount, setAmount] = useState(merchantInfo.amount);
  const [paymentCategory, setPaymentCategory] = useState<categoryOfPayment | undefined>();
  const [paymentNote, setPaymentNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Prevent multiple submissions before React rerenders.
  const submissionLock = useRef(false);

  // Bottom Sheet refs.
  const notesBottomSheetRef = useRef<BottomSheetHandle>(null);
  const categoryBottomSheetRef = useRef<BottomSheetHandle>(null);

  const deviceId = useDeviceStore((state) => state.deviceId);

  const {
    data: pairedDeviceInfo,
    isLoading: isPairingLoading,
    isError: isPairingError,
    refetch: refetchPairedDevice,
  } = useGetPairedDeviceInformation(deviceId ?? "");

  const { mutateAsync, isPending } = useSendPaymentRequest();

  const isBusy = isSubmitting || isPending;

  const handleAmountChange = useCallback((text: string) => {
    const cleaned = text.replace(/[^0-9.]/g, "");

    // Allow at most one decimal point.
    if ((cleaned.match(/\./g) ?? []).length > 1) {
      return;
    }

    // Allow at most two decimal places.
    if (!/^\d*\.?\d{0,2}$/.test(cleaned)) {
      return;
    }

    const numericValue = Number(cleaned);

    if (cleaned !== "" && cleaned !== "." && Number.isFinite(numericValue) && numericValue > MAX_AMOUNT) {
      toast.warning("Amount cannot exceed ₹1,00,000");
      return;
    }

    setAmount(cleaned);
  }, []);

  const handleOpenNotesBottomSheet = useCallback(() => {
    notesBottomSheetRef.current?.present();
  }, []);

  const handleCloseNotesBottomSheet = useCallback(() => {
    notesBottomSheetRef.current?.dismiss();
  }, []);

  const handleOpenCategoryBottomSheet = useCallback(() => {
    categoryBottomSheetRef.current?.present();
  }, []);

  const handleCloseCategoryBottomSheet = useCallback(() => {
    categoryBottomSheetRef.current?.dismiss();
  }, []);

  const handleSendPaymentRequest = useCallback(async () => {
    if (submissionLock.current || isPending) {
      return;
    }

    const validationError = validateAmount(amount);

    if (validationError) {
      toast.warning(validationError);
      return;
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0 || numericAmount > MAX_AMOUNT) {
      toast.warning("Enter a valid payment amount");
      return;
    }

    if (!deviceId) {
      toast.warning("Device information is unavailable");
      return;
    }

    const trustedDeviceId = pairedDeviceInfo?.pairedDevice?.deviceId;

    if (!trustedDeviceId) {
      toast.warning(
        isPairingLoading ? "Loading paired device information" : "No paired device found. Please try again.",
      );
      return;
    }

    const amountPaise = Math.round(numericAmount * 100);

    if (!Number.isSafeInteger(amountPaise)) {
      toast.warning("Invalid payment amount");
      return;
    }

    // Acquire the lock before awaiting the API request.
    submissionLock.current = true;
    setIsSubmitting(true);

    try {
      const payload: SendPaymentRequestDto = {
        trustedDeviceId,
        primaryDeviceId: deviceId,
        merchantName: merchantInfo.merchantName,
        merchantUpiId: merchantInfo.merchantUpiId,
        amountPaise,
        note: paymentNote.trim(),
      };

      const response = await mutateAsync(payload);

      if (!response?.paymentRequestId) {
        toast.warning("Unable to confirm the payment request");
        return;
      }

      const transferPayload: IPaymentRequestPendingScreenData = {
        category: paymentCategory,
        merchantName: merchantInfo.merchantName,
        merchantUpiId: merchantInfo.merchantUpiId,
        paymentRequestId: response.paymentRequestId,
        note: paymentNote.trim(),
        amount: numericAmount,
      };

      navigation.navigate("PaymentRequestPending", transferPayload);
    } catch (error) {
      console.error("Payment request creation failed", error);
      toast.warning("Failed to send payment request. Please try again.");
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  }, [
    amount,
    deviceId,
    pairedDeviceInfo,
    isPairingLoading,
    merchantInfo.merchantName,
    merchantInfo.merchantUpiId,
    paymentNote,
    paymentCategory,
    mutateAsync,
    isPending,
    navigation,
  ]);

  const additionalActions = getAdditionalActions({
    onAddNote: handleOpenNotesBottomSheet,
    onSelectCategory: handleOpenCategoryBottomSheet,
    category: paymentCategory,
    paymentNote,
  });

  return (
    <View style={styles.container}>
      <ScreenHeader
        pageTitle="Payment Details"
        onBackPress={() => pressableClickWithVibration(() => navigation.goBack())}
      />

      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <SectionHeader title="Merchant Information" />

          <MerchantInfoCard
            merchantName={merchantInfo.merchantName}
            upiId={merchantInfo.merchantUpiId}
            verified={true}
          />

          <Spacer size={20} />

          <SectionHeader title="Payment Summary" />

          <Card>
            <Text style={styles.amountText}>Enter Amount</Text>

            <View style={styles.amountInputContainer}>
              <View style={styles.amountInputWrapper}>
                <View style={styles.amountInputInnerWrapper}>
                  <Text style={styles.currencySymbol}>₹</Text>

                  <TextInput
                    accessibilityLabel="Payment amount in rupees"
                    accessibilityHint="Enter an amount up to one lakh rupees"
                    placeholder="0.00"
                    style={styles.amountInput}
                    keyboardType={Platform.OS === "ios" ? "decimal-pad" : "numeric"}
                    value={amount}
                    autoFocus
                    selectTextOnFocus
                    onChangeText={handleAmountChange}
                    editable={!isBusy}
                    maxLength={9}
                    returnKeyType="done"
                  />
                </View>

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Clear payment amount"
                  disabled={isBusy}
                  hitSlop={8}
                  onPress={() => handleAmountChange("")}
                  style={styles.clearButton}
                >
                  <Ionicons name="close-circle-sharp" size={28} color={colors.primary} />
                </Pressable>
              </View>

              <DividerWithText text="Or Select" lineColor={colors.primary} />

              <View style={styles.selectableAmountsContainer}>
                {PAYMENT_CONFIG.SELECTABLE_PAYMENT_AMOUNTS.map((amt) => (
                  <StatusChip
                    key={amt}
                    status="PAYMENT"
                    showDot={false}
                    customText={`+ ₹${amt}`}
                    backgroundColor={colors.white}
                    textColor={colors.primary}
                    size="md"
                    onPress={() => handleAmountChange(String(amt))}
                  />
                ))}
              </View>
            </View>

            {additionalActions.map((action) => (
              <ActionListItem
                key={action.id}
                icon={action.icon}
                title={action.title}
                subtitle={action.subtitle}
                iconBackgroundColor={action.backgroundColor}
                iconColor={action.iconColor}
                onPress={action.onPress}
              />
            ))}
          </Card>

          <Spacer size={20} />

          {isPairingError && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Unable to load paired device information.</Text>

              <Pressable
                accessibilityRole="button"
                disabled={isPairingLoading || isBusy}
                onPress={() => void refetchPairedDevice()}
              >
                <Text style={styles.retryText}>Retry</Text>
              </Pressable>
            </View>
          )}

          <Button
            title={isBusy ? "Sending Request..." : "Send Request"}
            icon="paper-plane"
            fullWidth
            iconPosition="left"
            onPress={handleSendPaymentRequest}
            loading={isBusy}
            disabled={isBusy || isPairingLoading || !deviceId}
          />

          {isPairingLoading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={colors.primary} />
              <Text style={styles.loadingText}>Checking paired device...</Text>
            </View>
          )}
        </ScrollView>

        {/* Notes Bottom Sheet */}
        <BottomSheet ref={notesBottomSheetRef} snapPoints={["50%"]} contentPadding={10} keyboardBehavior="interactive">
          <PaymentNoteBottomSheetContent
            paymentNote={paymentNote}
            onChangeNote={setPaymentNote}
            onSave={handleCloseNotesBottomSheet}
          />
        </BottomSheet>

        {/* Category Bottom Sheet */}
        <BottomSheet
          ref={categoryBottomSheetRef}
          snapPoints={["80%"]}
          contentPadding={10}
          keyboardBehavior="interactive"
        >
          <PaymentCategoryBottomSheetContent
            category={paymentCategory}
            onChangeCategory={setPaymentCategory}
            onSave={handleCloseCategoryBottomSheet}
          />
        </BottomSheet>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
    flexGrow: 1,
  },
  amountText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: "600",
  },
  amountInputInnerWrapper: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
    minWidth: 0,
  },
  amountInputContainer: {
    backgroundColor: colors.primaryLight,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingBottom: spacing.sm,
  },
  amountInput: {
    ...typography.logoTitle,
    color: colors.textPrimary,
    borderRadius: radius.sm,
    padding: spacing.sm,
    flex: 1,
    minWidth: 0,
  },
  amountInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
    minHeight: 60,
  },
  currencySymbol: {
    ...typography.logoTitle,
    color: colors.textPrimary,
    marginRight: spacing.sm,
  },
  clearButton: {
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xs,
  },
  selectableAmountsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
  errorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: spacing.md,
  },
  errorText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    flex: 1,
  },
  retryText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: "600",
    padding: spacing.sm,
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  loadingText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
});
