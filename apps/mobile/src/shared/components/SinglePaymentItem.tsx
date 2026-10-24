import { Pressable, StyleSheet, Text, View } from "react-native";
import { DateDisplay } from "./DateDisplay";
import { StatusChip } from "./StatusChip";
import { colors, typography } from "../../theme";
import { formatCurrency } from "../utils/formatters";
import { Spacer } from "./Spacer";
import { Ionicons } from "@expo/vector-icons";
import { Payment } from "../../types";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { iconColors, iconMapper } from "../utils/iconMapper";
import { PaymentStatus } from "@trustpe/types";

interface SinglePaymentItemProps {
  payment: Payment;
  showUpiId?: boolean;
  showClockIcon?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const SinglePaymentItem = ({ payment, showUpiId, showClockIcon }: SinglePaymentItemProps) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <AnimatedPressable
      onPress={payment.onPress ?? (() => {})}
      onPressIn={() => {
        scale.value = withTiming(0.98, { duration: 100 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 150 });
      }}
      style={[animatedStyle]}
    >
      <View style={[styles.card]}>
        <View style={styles.merchantInfoContainer}>
          <View
            style={[styles.iconContainer, { backgroundColor: iconColors(payment.categoryOfPayment).backgroundColor }]}
          >
            <Ionicons
              name={iconMapper(payment.categoryOfPayment)}
              size={20}
              color={iconColors(payment.categoryOfPayment).color}
            />
          </View>
          <View>
            <Text style={styles.merchantName}>{payment.merchantName}</Text>
            {showUpiId && <Text style={styles.upiId}>UPI ID: {payment.upiId}</Text>}
            {showUpiId && <Spacer size={5} />}
            <DateDisplay
              date={payment.paymentTime ?? ""}
              clockIcon={showClockIcon}
              showTime={payment.paymentStatus === PaymentStatus.REJECTED}
            />
          </View>
        </View>
        <View style={styles.merchantCtaContainer}>
          <View>
            <Text style={styles.amount}>{formatCurrency(payment.amount)}</Text>
            <StatusChip status={payment.paymentStatus} size="sm" />
          </View>
          <View>
            <Ionicons name="chevron-forward-outline" size={20} color={colors.textSecondary} />
          </View>
        </View>
      </View>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  merchantName: {
    ...typography.bodySmall,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  upiId: {
    ...typography.caption,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
  merchantInfoContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  infoContainer: {
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: 10,
    marginTop: 10,
  },
  merchantCtaContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  amount: {
    ...typography.subhead,
    fontWeight: "600",
    color: colors.textPrimary,
  },
});
