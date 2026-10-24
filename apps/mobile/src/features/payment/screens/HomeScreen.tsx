import React from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { colors, radius, shadows, spacing, typography } from "../../../theme";
import { Button, Card, SectionHeader } from "../../../shared/components";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { useMyDevices } from "../../devices/hooks/useDevices";
import { DeviceType } from "../../../types";
import { RootStackParamList } from "../../../navigation/types";
import { LivePaymentActivity } from "../../../shared/components/LivePaymentActivity";
import { Spacer } from "../../../shared/components/Spacer";
import { QuickActions } from "../components/QuickActions";
import { quickActionsConfig } from "../../../shared/config/quickActions.config";
import { TrustedDevicePanel } from "../../../shared/components/TrustedDevicePanel";
import { recentPaymentsDummyData, trustedDevicesDummyData } from "../../../shared/data/dummyData";
import { RecentPayments } from "../../../shared/components/RecentPayments";
import { Header } from "../../../shared/components/MainHeader";
import { PaymentStatus } from "@trustpe/types";
import { useAuthStore } from "../../../shared/store/authStore";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const deviceId = useDeviceStore((state) => state.deviceId);
  // const deviceType = useDeviceStore((state) => state.deviceType);
  const deviceDetails = useDeviceStore((state) => state);
  const authStore = useAuthStore((state) => state);
  const { data, isLoading, refetch, isRefetching } = useMyDevices(deviceId);
  console.log("STORED DATA : ", JSON.stringify(deviceDetails), JSON.stringify(authStore));

  // const isPrimary = deviceType === DeviceType.PRIMARY;
  const pairedDevice = data?.pairedDevice ?? null;

  const handlePairDevicePress = () => {
    if (deviceDetails.deviceType === DeviceType.PRIMARY) {
      navigation.navigate("PrimaryDevicePairing");
    } else if (deviceDetails.deviceType === DeviceType.PAYMENT) {
      navigation.navigate("PaymentDevicePairing");
    } else {
      console.warn("Device type is not set. Cannot navigate to pairing screen.");
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView contentContainerStyle={styles.content} refreshControl={<RefreshControl refreshing={isRefetching} />}>
        <View>
          <Header />
          <Spacer size={20} />
        </View>

        <SectionHeader title="Live Activity" actionLabel="View all" onActionPress={() => {}} />
        <LivePaymentActivity
          amount="250"
          merchantName="New Medical Store"
          paymentStatus={PaymentStatus.PENDING}
          categoryOfPayment="Healthcare"
          upiId="sauravnikam@okicici"
          paymentTime="2026-07-29T16:32:46.631Z"
          onPress={handlePairDevicePress}
        />

        <Spacer size={20} />
        <SectionHeader title="Quick Actions" />
        <QuickActions data={quickActionsConfig} />

        <SectionHeader title="Trusted Devices" actionLabel="View all" onActionPress={() => {}} />
        <TrustedDevicePanel data={trustedDevicesDummyData} />

        <Spacer size={20} />
        <SectionHeader title="Recent Payments" actionLabel="View all" onActionPress={() => {}} />
        <RecentPayments data={recentPaymentsDummyData} />
      </ScrollView>
    </SafeAreaView>
  );
}

const steps: Array<{ title: string; description: string; icon: keyof typeof Ionicons.glyphMap }> = [
  { title: "Scan the QR", description: "Point your camera at a merchant UPI QR code.", icon: "camera-outline" },
  { title: "Confirm amount", description: "Review merchant details and enter the amount.", icon: "cash-outline" },
  {
    title: "Approve remotely",
    description: "Your paired device approves and completes payment.",
    icon: "checkmark-done-outline",
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  primaryDeviceBannerContainer: {
    ...shadows.md,
    borderRadius: radius.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  bannerTextContainer: {
    flex: 1,
    paddingRight: spacing.md,
  },
  banner: {
    width: 150,
    height: 150,
    // borderRadius: radius.md,
    // overflow: 'hidden',
  },
  bannerMetaText: {
    ...typography.caption,
    paddingTop: spacing.xs,
    paddingBottom: spacing.md,
  },
});
