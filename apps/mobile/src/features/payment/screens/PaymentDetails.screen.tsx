import { ScrollView, StyleSheet, View, Text, TextInput, TouchableOpacity } from "react-native";
import { ScreenHeader } from "../../../shared/components/ScreenHeader";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { Button, Card, SectionHeader, StatusChip } from "../../../shared/components";
import { colors, radius, spacing, typography } from "../../../theme";
import { SinglePaymentItem } from "../../../shared/components/SinglePaymentItem";
import { Payment, UpiPaymentData } from "../../../types";
import { Spacer } from "../../../shared/components/Spacer";
import { MerchantInfoCard } from "../../../shared/components/MerchantnInfoCard";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { DividerWithText } from "../../../shared/components/DividerWithText";
import { Chip } from "../../../shared/components/Chip";
import { PAYMENT_CONFIG } from "../../../shared/services/storage/constants";
import { toast } from "../../../shared/store/toastStore";
import { QuickActionCard } from "../components/QuickActions";
import { ActionListItem } from "../../../shared/components/ActionListItem";
import { iconColors, iconMapper } from "../../../shared/utils/iconMapper";
import { CallOut } from "../../../shared/components/Callout";
import { useGetPairedDeviceInformation } from "../../devices/hooks/useGetPairedDeviceInformation";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { useSendPaymentRequest } from "../hooks/usePayment";
import { SendPaymentRequestDto } from "@trustpe/types";
// import AmountInput from "../../../shared/components/AmountInput";

type PaymentDetailsRouteParams = {
  PaymentDetails: {
    upiData: UpiPaymentData;
  };
};

const additionalActions = [
  {
    id: 1,
    icon: iconMapper("Bills"),
    title: "Add Note",
    iconColors: iconColors("Courier").color,
    backgroundColor: iconColors("Courier").backgroundColor,
    subtitle: "E.g. Medical Expenses for June",
  },
  {
    id: 2,
    icon: iconMapper("Business"),
    iconColors: iconColors("Business").color,
    backgroundColor: iconColors("Business").backgroundColor,
    title: "Payment Category",
    subtitle: "E.g. Healthcare",
  },
];

export const PaymentDetailsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<PaymentDetailsRouteParams, "PaymentDetails">>();

  const MERCHANT_INFO = {
    merchantName: route.params.upiData.merchantName,
    merchantUpiId: route.params.upiData.upiId,
    amount: String(route.params.upiData.amount),
  };

  const [amount, setAmount] = useState<string>(MERCHANT_INFO.amount);

  // Device info
  const deviceDetails = useDeviceStore((state) => state);
  if (!deviceDetails.deviceId) {
    throw new Error("Devie Id is missing!");
  }

  const { data, isLoading, isError, error, refetch } = useGetPairedDeviceInformation(deviceDetails.deviceId);
  const { mutate } = useSendPaymentRequest();

  console.log("data", data);

  const handleAmountChange = (text: string) => {
    // Remove any non-numeric characters except for the decimal point
    const numericText = text.replace(/[^0-9.]/g, "");
    if (Number(numericText) > 100000) {
      toast.warning("Amount cannot exceed ₹100,000");
      return;
    } else if (Number(numericText) < 0) {
      toast.warning("Amount cannot be negative");
      return;
    } else if (numericText.split(".").length > 2) {
      toast.warning("Invalid amount format");
      return;
    }
    setAmount(numericText);
  };

  const handleSendPaymentRequest = () => {
    if (!data?.pairedDevice?.deviceId || !deviceDetails.deviceId) {
      throw new Error("");
    }

    const payload: SendPaymentRequestDto = {
      trustedDeviceId: data?.pairedDevice?.deviceId,
      primaryDeviceId: deviceDetails.deviceId,
      merchantName: MERCHANT_INFO.merchantName,
      merchantUpiId: MERCHANT_INFO.merchantUpiId,
      amountPaise: Number(amount) * 100,
      note: "",
    };

    console.log("payload", payload);

    mutate(payload);
  };

  return (
    <View>
      <ScreenHeader
        pageTitle="Payment Details"
        onBackPress={() => pressableClickWithVibration(() => navigation.goBack())}
      />
      <ScrollView>
        <View style={styles.scrollContent}>
          <SectionHeader title="Merchant Information" />
          <MerchantInfoCard
            merchantName={MERCHANT_INFO.merchantName}
            upiId={MERCHANT_INFO.merchantUpiId}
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
                    placeholder="0.00"
                    style={styles.amountInput}
                    keyboardType="numeric"
                    value={amount}
                    onChangeText={handleAmountChange}
                  />
                </View>
                <TouchableOpacity onPress={() => handleAmountChange("")}>
                  <Ionicons name="close-circle-sharp" size={30} color={colors.primary} />
                </TouchableOpacity>
              </View>

              <DividerWithText text="Or Select" lineColor={colors.primary} />

              <View style={styles.selectableAmountsContainer}>
                {PAYMENT_CONFIG.SELECTABLE_PAYMENT_AMOUNTS.map((amt, index) => (
                  <StatusChip
                    key={index}
                    status="PAYMENT"
                    showDot={false}
                    customText={`+ ₹${amt.toString()}`}
                    backgroundColor={colors.white}
                    textColor={colors.primary}
                    size="md"
                    onPress={() => handleAmountChange(amt.toString())}
                  />
                ))}
              </View>
            </View>

            {/* <Spacer size={10} /> */}
            {additionalActions.map((action) => (
              <ActionListItem
                key={action.id}
                icon={action.icon}
                title={action.title}
                subtitle={action.subtitle}
                iconBackgroundColor={action.backgroundColor}
                iconColor={action.iconColors}
                onPress={() => {}}
              />
            ))}
          </Card>

          <Spacer size={20} />

          {/* <CallOut
            iconName="shield-checkmark-sharp"
            title="Secure & End-to-End Encrypted"
            description="Your devices are connected directly to your trusted payment device. No one else can access or approve your payments."
          /> */}

          <Button
            title="Send Request"
            icon="paper-plane"
            fullWidth
            iconPosition="left"
            onPress={() => handleSendPaymentRequest()}
          />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  amountText: {
    ...typography.bodySmall,
    color: colors.primary,
    fontWeight: "600",
  },
  amountInputInnerWrapper: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
    width: "90%",
  },
  amountInputContainer: {
    backgroundColor: colors.primaryLight,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    borderRadius: radius.sm,
    position: "relative",
    paddingRight: spacing.sm,
    paddingLeft: spacing.sm,
    paddingBottom: spacing.sm,
  },
  amountInput: {
    ...typography.logoTitle,
    color: colors.textPrimary,
    borderRadius: radius.sm,
    padding: spacing.sm,
    width: "90%",
  },
  amountInputWrapper: {
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    width: "100%",
  },

  currencySymbol: {
    ...typography.logoTitle,
    color: colors.textPrimary,
    marginRight: spacing.sm,
    width: "10%",
  },

  selectableAmountsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: spacing.sm,
  },
});
