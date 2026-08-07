import { ScrollView, StyleSheet, Text, View } from "react-native";
import MobileDeviceRegestrationDoneIcon from "../../../../assets/mobile/done-registration.svg";
import { colors, spacing, typography } from "../../../theme";
import { DeviceHeader } from "../components/DeviceHeader";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NativeStackNavigationProp, NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { Button, Card, StatusChip } from "../../../shared/components";
import { Ionicons } from "@expo/vector-icons";
import { DeviceInfo } from "../../../constants/application.config";
import { Spacer } from "../../../shared/components/Spacer";
import { CallOut } from "../../../shared/components/Callout";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { useNavigation } from "@react-navigation/native";
import { useAuthStore } from "../../../shared/store/authStore";
import { generateCryptoHash } from "../../../shared/utils/crypto";
import { getPushNotificationToken } from "../../../shared/utils/notification";
import { useDeviceRegister } from "../hooks/useDeviceRegister";
import { RegisterDeviceDto } from "@trustpe/types";

type Props = NativeStackScreenProps<RootStackParamList, "RegisterDeviceInformation">;

const PRIMARY_DEVICE_NEXT_STEPS_INFO =
  "Your device will be registered as a Primary Device. You can now send payment requests to your trusted Payment Device for approval.";
const PAYMENT_DEVICE_NEXT_STEPS_INFO =
  "Your device will be registered as a Payment Device. You can now approve payment requests from your trusted Primary Device and complete payments using your payment methods.";

interface DeviceDetails {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  needChip?: boolean;
  theming: {
    backgroundColor: string;
    textColor: string;
  };
}

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const RegisterDeviceInformation = ({ route }: Props) => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const deviceData = useAuthStore((state) => state);
  const { mutate: registerNewDevice, isPending } = useDeviceRegister();

  const redirectHomeScreen = () => {
    pressableClickWithVibration(async () => {
      const payload = [
        DeviceInfo.DEIVICE_ID,
        DeviceInfo.DEVICE_BRAND,
        DeviceInfo.DEVICE_MANUFACTURER,
        DeviceInfo.DEVICE_MODEL_NAME,
        DeviceInfo.DEVICE_OS_NAME,
      ].join("|");

      const finalDeiveId = await generateCryptoHash(payload);
      const pushNotificationToken = await getPushNotificationToken();
      console.log("Push Notification Token:", pushNotificationToken);
      const apiPayload: RegisterDeviceDto = {
        deviceId: finalDeiveId,
        deviceName: DeviceInfo.DEVICE_MODEL_NAME ?? "Unknown Device",
        deviceType: route.params.deviceRole,
        platform: DeviceInfo.DEVICE_OS_NAME === "iOS" ? "IOS" : "ANDROID",
        pushToken: pushNotificationToken ?? undefined,
      };
      registerNewDevice(apiPayload);
    });
  };

  const DeviceDetails: DeviceDetails[] = [
    {
      icon: "information-circle-outline",
      title: "Device Name",
      value: DeviceInfo.DEVICE_MODEL_NAME ?? "Unknown Device",
      theming: {
        backgroundColor: colors.primaryBgLight,
        textColor: colors.primary,
      },
    },
    {
      icon: "phone-portrait-outline",
      title: "Device Type",
      needChip: true,
      value: route.params.deviceRole === "PRIMARY" ? "Primary Device" : "Payment Device",
      theming: {
        backgroundColor: colors.successLight,
        textColor: colors.success,
      },
    },
    {
      icon: "hardware-chip-outline",
      title: "Device Info",
      value: `${DeviceInfo.DEVICE_OS_NAME} | ${DeviceInfo.DEVICE_OS_VERSION}`,
      theming: {
        backgroundColor: colors.purpleLight,
        textColor: colors.purple,
      },
    },
    {
      icon: DeviceInfo.DEVICE_BRAND === "Apple" ? "logo-apple" : "logo-android",
      title: "Brand Name",
      value: DeviceInfo.DEVICE_BRAND ?? "Unknown Brand",
      theming: {
        backgroundColor: colors.warningLight,
        textColor: colors.warning,
      },
    },
  ];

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
          <DeviceHeader
            title="Almost Done!"
            description="Review your deivce information and confirm to complete the registration process."
            Icon={MobileDeviceRegestrationDoneIcon}
            IconWidth={220}
            IconHeight={200}
            needBackButton
          />
        </View>
        <View style={styles.lowerAuthArea}>
          <ScrollView>
            <Card style={styles.deviceDetailsContainer}>
              <Text style={styles.deviceDetailsContainerTitle}>Your Device Details</Text>

              <View>
                {DeviceDetails.map((item, index) => (
                  <View
                    style={[
                      styles.deviceDetailsContainerSingle,
                      { borderBottomWidth: DeviceDetails.length - 1 === index ? 0 : 1 },
                    ]}
                    key={index}
                  >
                    <View style={styles.deviceDetailsContainerSingleLeft}>
                      <View
                        style={[
                          styles.deviceDetailsContainerSingleIcon,
                          { backgroundColor: item.theming.backgroundColor },
                        ]}
                      >
                        <Ionicons name={item.icon} size={22} color={item.theming.textColor} />
                      </View>
                      <View>
                        <Text style={{ ...typography.bodySmall, fontWeight: "500" }}>{item.title}</Text>
                      </View>
                    </View>
                    <View>
                      {item.needChip ? (
                        <StatusChip status="PAYMENT" showDot={false} size="sm" customText={item.value} />
                      ) : (
                        <Text style={{ ...typography.bodySmall, color: colors.textPrimary, fontWeight: "500" }}>
                          {item.value}
                        </Text>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            </Card>

            <Spacer size={20} />

            <CallOut
              iconName="information-circle-outline"
              title="What happens next?"
              description={
                route.params.deviceRole === "PRIMARY" ? PRIMARY_DEVICE_NEXT_STEPS_INFO : PAYMENT_DEVICE_NEXT_STEPS_INFO
              }
            />
            <Spacer size={20} />
            <Button
              title="Complete Device Registration"
              loading={isPending}
              onPress={() => {
                pressableClickWithVibration(redirectHomeScreen);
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
  deviceDetailsContainer: {
    padding: spacing.lg,
  },
  deviceDetailsContainerTitle: {
    ...typography.body,
    fontWeight: "600",
  },
  deviceDetailsContainerSingle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: spacing.sm,
    // backgroundColor: colors.primaryBgLight,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  deviceDetailsContainerSingleLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  deviceDetailsContainerSingleIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.primaryBgLight,
  },
});
