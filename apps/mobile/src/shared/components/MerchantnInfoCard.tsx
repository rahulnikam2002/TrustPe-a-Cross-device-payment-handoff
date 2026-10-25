import { StyleSheet, Text, View } from "react-native";
import { MerchantInfo } from "../../types";
import { Card } from "./Card";
import { colors, radius, typography } from "../../theme";
import { SectionHeader } from "./SectionHeader";
import { Ionicons } from "@expo/vector-icons";
import { iconColors, iconMapper } from "../utils/iconMapper";
import { VerifiedBadge } from "./VerifiedBadge";
import { Spacer } from "./Spacer";

export const MerchantInfoCard = ({ merchantName, upiId, verified, icon }: MerchantInfo) => {
  const verifiedText = verified ? "Verified Merchant" : "Merchant Not Verified";
  return (
    <Card>
      <View>
        {/* <SectionHeader title="Merchant Information" /> */}
        <View style={styles.merchantInfoCardContent}>
          <View style={styles.merchantInfoCardIcon}>
            <Ionicons name={icon ?? iconMapper("Store")} size={25} color={iconColors("Store").color} />
          </View>
          <View>
            <Text style={styles.merchantInfoCardTitle}>{merchantName}</Text>
            <Text style={styles.upiId}>UPI ID: {upiId}</Text>
            <Spacer size={5} />
            <VerifiedBadge isVerified={verified} text={verifiedText} />
          </View>
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  merchantInfoCardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    // marginTop: 10,
  },
  merchantInfoCardTitle: {
    ...typography.bodyMedium,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  upiId: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    fontWeight: "600",
  },
  merchantInfoCardIcon: {
    width: 50,
    height: 50,
    borderRadius: radius.full,
    backgroundColor: iconColors("Store").backgroundColor,
    justifyContent: "center",
    alignItems: "center",
  },
});
