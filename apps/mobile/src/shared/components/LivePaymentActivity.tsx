import { StyleSheet, Text, View } from "react-native";
import { Payment, PaymentStatus, UpiPaymentData } from "../../types";
import { Card } from "./Card";
import { colors, typography } from "../../theme";
import { Ionicons } from "@expo/vector-icons";
import { DateDisplay } from "./DateDisplay";
import { Spacer } from "./Spacer";
import { formatCurrency } from "../utils/formatters";
import { Chip } from "./Chip";
import { pressableClickWithVibration } from "../utils/clicks";
import { StatusChip } from "./StatusChip";
import { SinglePaymentItem } from "./SinglePaymentItem";

interface LivePaymentActivityProps extends Payment {}

export const LivePaymentActivity = (props: LivePaymentActivityProps) => {
  return (
    <Card onPress={() => pressableClickWithVibration(props.onPress ?? (() => {}))} style={{ padding: 15 }}>
      <SinglePaymentItem payment={props} showClockIcon showUpiId />
      <View style={[styles.card, styles.infoContainer]}>
        <View style={styles.pendingApproalHelperContainer}>
          <View style={styles.iconContainerPendingApproval}>
            <Ionicons name="shield-checkmark-outline" size={20} color={colors.primaryDark} />
          </View>
          <View>
            <Text style={styles.pendingApproalTextHelp}>Waiting for approval on Rahul's iPhone</Text>
            <Text style={typography.caption}>We'll notify you once it's approved.</Text>
          </View>
        </View>
        <View style={styles.iconContainerPendingApproval}>
          <Ionicons name="phone-portrait-outline" size={20} color={colors.primaryDark} />
        </View>
      </View>
    </Card>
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
    backgroundColor: colors.warningLight,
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
  pendingApproalTextHelp: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: "600",
  },
  pendingApproalHelperContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconContainerPendingApproval: {
    backgroundColor: colors.primaryLight,
    width: 30,
    height: 30,
    borderRadius: 10,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },
});
