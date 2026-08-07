import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import { colors, spacing, typography } from "../../../theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Spacer } from "../../../shared/components/Spacer";
import { Button, Card, StatusChip } from "../../../shared/components";
import { DeviceRole } from "@trustpe/types";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { CallOut } from "../../../shared/components/Callout";
import MobilePaymentIcon from "../../../../assets/mobile/payments_mobile.svg";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useNavigation } from "@react-navigation/native";
import { DeviceHeader } from "../components/DeviceHeader";

interface DeviceRoleData {
  deviceType: DeviceRole;
  title: string;
  description: string;
  chipText: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const DEVICE_ROLE_DATA: DeviceRoleData[] = [
  {
    deviceType: "PRIMARY",
    title: "Payment Sending Device",
    description: "This device will send payment request to a trusted payment device for approval.",
    chipText: "Does not require UPI / Bank Account",
    icon: "shield-checkmark-sharp",
  },
  {
    deviceType: "PAYMENT",
    title: "Approving Payment Device",
    description: "This device will approve payment requests and complete payments using your payment methods.",
    chipText: "Has UPI / Bank Account / Wallet",
    icon: "phone-portrait-outline",
  },
];

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const DeviceRegisterScreen = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();

  const [deviceRole, setDeviceRole] = useState<DeviceRole>("PRIMARY");

  const onRegisterDeviceChange = (item: any) => {
    pressableClickWithVibration(() => {
      setDeviceRole(item.deviceType as DeviceRole);
    });
  };

  const redirectTODeviceRegister = (deviceRole: DeviceRole) => {
    navigation.navigate("RegisterDeviceInformation", { deviceRole });
  };

  return (
    <View style={styles.container}>
      {/* Top Banner - 40% */}
      <View
        style={[
          styles.upperContainerBanner,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        {/* Banner Content */}
        <View style={styles.upperContainerBanner}>
          {/* <View style={styles.containerWrapper}>
            <View style={styles.upperContainerText}>
              <View style={styles.logoContainer}>
                <Text style={{ ...typography.headline, fontWeight: "700" }}>Trust</Text>
                <Text style={{ ...typography.headline, color: colors.primary, fontWeight: "700" }}>Pe</Text>
              </View>
              <Spacer size={25} />
              <View>
                <Text style={styles.pageTitle}>Let's Register your Device</Text>
                <Spacer size={8} />
                <Text style={styles.pageDescription}>Register this device to use TrustPe securly and efficiently.</Text>
              </View>
            </View>
            <View style={styles.upperContainerImg}>
              {typeof Icon === "number" ? (
                <Image source={Icon} style={styles.mobileIcon} resizeMode="contain" />
              ) : (
                <Icon width={220} height={280} />
              )}
            </View>
          </View> */}
          <DeviceHeader
            title="Let's Register your Device"
            description="Register this device to use TrustPe securely and efficiently."
            Icon={MobilePaymentIcon}
          />
        </View>
        <View style={styles.lowerAuthArea}>
          <ScrollView>
            <Text style={styles.lowerAuthAreaHeading}>Choose the role of this device</Text>
            <Spacer size={15} />
            {DEVICE_ROLE_DATA.map((item) => (
              <Card
                style={{
                  ...styles.deviceRoleContainer,
                  borderColor: item.deviceType === deviceRole ? colors.primary : colors.neutralLight,
                  borderWidth: 1,
                }}
                key={item.deviceType}
                onPress={() => onRegisterDeviceChange(item)}
              >
                <View style={styles.deviceRoleContainerLeft}>
                  <View
                    style={[
                      styles.deviceRoleIconContainer,
                      { backgroundColor: item.deviceType === "PAYMENT" ? colors.successLight : colors.primaryLight },
                    ]}
                  >
                    <Ionicons
                      name={item.icon}
                      size={30}
                      color={item.deviceType === "PAYMENT" ? colors.success : colors.primary}
                    />
                  </View>
                  <View>
                    <View style={styles.deviceRoleTextContainer}>
                      <Text style={{ ...typography.bodySmall, color: colors.textPrimary, fontWeight: "700" }}>
                        {item.title}
                      </Text>
                      <StatusChip status={item.deviceType} size="sm" showDot={false} />
                    </View>
                    <Spacer size={5} />
                    <Text style={styles.deviceRoleTextDescription}>{item.description}</Text>
                    <Spacer size={10} />
                    <StatusChip
                      status={item.deviceType === deviceRole ? "PRIMARY" : ""}
                      size="sm"
                      showDot={false}
                      customText={item.chipText}
                    />
                  </View>
                </View>
                <View>
                  <Ionicons
                    name={item.deviceType === deviceRole ? "radio-button-on" : "radio-button-off"}
                    size={22}
                    color={item.deviceType === deviceRole ? colors.primary : colors.textSecondary}
                  />
                </View>
              </Card>
            ))}
            <Spacer size={5} />

            <CallOut
              iconName="shield-checkmark-sharp"
              title="Why do we need this?"
              description="To keep your payments secure, each device has a specific role. You can register multiple devices and manage them anytime."
            />
            <Spacer size={25} />

            <Button
              title="Continue"
              onPress={() => {
                pressableClickWithVibration(() => redirectTODeviceRegister(deviceRole));
              }}
              fullWidth
              size="md"
              variant="primary"
              icon="arrow-forward"
              iconPosition="extreme-right"
            />
          </ScrollView>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  upperContainerBanner: {
    flex: 2.3,
    // backgroundColor: colors.primary,
  },

  lowerAuthArea: {
    flex: 7.7,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  containerWrapper: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    flexDirection: "row",
  },
  pageTitle: {
    ...typography.title3,
    fontWeight: "700",
  },
  pageDescription: {
    ...typography.caption,
  },
  upperContainerText: {
    width: "50%",
  },
  upperContainerImg: {
    width: "50%",
  },
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  lowerAuthAreaHeading: {
    ...typography.headline,
    fontWeight: "700",
  },
  deviceRoleIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  deviceRoleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.xl,
    marginBottom: spacing.md,
  },
  deviceRoleContainerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.md,
    width: "95%",
  },
  deviceRoleTextContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  deviceRoleTextDescription: {
    ...typography.caption,
    color: colors.textSecondary,
    width: "45%",
  },
  mobileIcon: {
    width: "100%",
    height: 220,
  },
});
