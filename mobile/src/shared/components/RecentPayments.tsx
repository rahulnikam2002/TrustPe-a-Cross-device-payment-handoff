import { StyleSheet, Text, View } from "react-native";
import { Payment } from "../../types";
import { Card } from "./Card";
import { colors, typography } from "../../theme";
import { formatCurrency } from "../utils/formatters";
import { DateDisplay } from "./DateDisplay";
import { Spacer } from "./Spacer";
import { Ionicons } from "@expo/vector-icons";
import { StatusChip } from "./StatusChip";
import { SinglePaymentItem } from "./SinglePaymentItem";

export const RecentPayments = ({ data }: { data: Payment[] }) => {
  return (
    <Card style={{ padding: 0 }}>
      {data.slice(0, 150).map((payment, index) => (
        <View
          key={index}
          style={[styles.singlePaymentItemContainer, { borderBottomWidth: index === data.length - 1 ? 0 : 1 }]}
        >
          <SinglePaymentItem payment={payment} showUpiId={false} showClockIcon={false} />
        </View>
      ))}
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
  singlePaymentItemContainer: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
});
