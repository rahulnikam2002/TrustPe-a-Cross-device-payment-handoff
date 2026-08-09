import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../../theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DeviceHeader } from "../components/DeviceHeader";
import MobilePaymentIcon from "../../../../assets/mobile/payments_mobile.svg";
import { CallOut } from "../../../shared/components/Callout";
import { Button, Card } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";
import { Timer } from "../../../shared/components/Timer";
import { QRCode } from "../../../shared/components/QRCode";
import { DividerWithText } from "../../../shared/components/DividerWithText";
import { useEffect, useState } from "react";
import * as Clipboard from "expo-clipboard";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { Ionicons } from "@expo/vector-icons";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { useGeneratePairingCode } from "../hooks/useGeneratePairingCode";

export const PrimaryDevicePairingScreen = () => {
  const [qrCodeValue, setQRCodeValue] = useState("7K3P 9M2D");
  const [copyBtnText, setCopyBtnText] = useState("Copy");
  const [expiresAt, setExpiresAt] = useState<number>(5 * 60); // 5 minutes in seconds
  const [copyBtnIcon, setCopyBtnIcon] = useState<keyof typeof Ionicons.glyphMap>("copy-outline");
  const insets = useSafeAreaInsets();

  const deviceId = useDeviceStore((state) => state.deviceId);

  const { mutate, isPending, data } = useGeneratePairingCode();

  const copyToClipboard = (text: string) => {
    pressableClickWithVibration(async () => {
      await Clipboard.setStringAsync(text);

      setCopyBtnText("Copied");
      setCopyBtnIcon("checkmark-outline");

      setTimeout(() => {
        setCopyBtnText("Copy");
        setCopyBtnIcon("copy-outline");
      }, 2000);
    });
  };

  const generatePairingCode = () => {
    if (!deviceId) {
      console.error("Device ID is not available. Cannot generate pairing code.");
      return;
    }

    mutate({ deviceId });
  };

  /**
   * Generate pairing code when deviceId is available.
   */
  useEffect(() => {
    if (!deviceId) {
      return;
    }

    generatePairingCode();
  }, [deviceId]);

  /**
   * Update QR code whenever API response changes.
   */
  useEffect(() => {
    if (!data?.pairCode) {
      return;
    }

    console.log("New pairing code:", data.pairCode);

    setQRCodeValue(data.pairCode);
    const remainingSeconds = Math.max(0, Math.floor((new Date(data.expiresAt).getTime() - Date.now()) / 1000));
    setExpiresAt(remainingSeconds);
  }, [data?.pairCode]);

  return (
    <View style={styles.container}>
      {isPending ? (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text>Generating Pairing Code...</Text>
        </View>
      ) : (
        <View style={styles.container}>
          <View
            style={[
              styles.upperContainerBanner,
              {
                paddingTop: insets.top,
              },
            ]}
          >
            <View style={styles.upperContainerBanner}>
              <DeviceHeader
                title="Pair a New Device"
                description="Connect your Primary Device to a Trusted Payment Device to send and approve payments."
                needBackButton
                Icon={MobilePaymentIcon}
              />
            </View>
          </View>
          <View style={styles.lowerContainerArea}>
            <ScrollView>
              <CallOut
                iconName="shield-checkmark-sharp"
                title="Secure & End-to-End Encrypted"
                description="Your devices are connected directly to your trusted payment device. No one else can access or approve your payments."
              />

              <Spacer size={15} />

              <Card>
                <View style={styles.scanQRContainerHeader}>
                  <View style={styles.scanQRContainerHeaderLeft}>
                    <Text style={{ ...typography.bodySmall, color: colors.textPrimary, fontWeight: "600" }}>
                      Scan this QR on your Payment Device
                    </Text>
                    <Text style={{ ...typography.caption }}>
                      Open TrustPe on your Payment Device and tap on the "Pair New Device" option to scan.
                    </Text>
                  </View>
                  <View>
                    <Timer duration={expiresAt} onComplete={() => console.log("Comp.")} />
                  </View>
                </View>
                <Spacer size={8} />
                <View style={styles.qrCodeContainer}>
                  <Card>
                    <QRCode value={qrCodeValue} size={100} />
                  </Card>
                </View>

                <Spacer size={5} />
                <DividerWithText />
                <Spacer size={10} />

                <View style={styles.customCodeContainer}>
                  <View style={styles.customCodeContainerLeft}>
                    <Text style={{ ...typography.caption, color: colors.textSecondary, fontWeight: "500" }}>
                      Your pairing code
                    </Text>
                    <Text style={{ ...typography.title3, color: colors.primary, fontWeight: "700" }}>
                      {qrCodeValue}
                    </Text>
                  </View>
                  <View style={styles.customCodeContainerRight}>
                    <Button
                      title={copyBtnText}
                      fullWidth={false}
                      size="md"
                      variant="ghost"
                      icon={copyBtnIcon}
                      iconSize={15}
                      onPress={() => copyToClipboard(qrCodeValue)}
                    />
                  </View>
                </View>
                <Spacer size={10} />
                <Text style={{ ...typography.caption, textAlign: "center" }}>
                  Use this code if you can't scan the QR code.
                </Text>
              </Card>

              <Spacer size={15} />

              <CallOut
                iconName="bulb-outline"
                title="Need help with pairing?"
                description="Watch out comprehensive guide on how to pair your devices securely and easily."
                actionText="View Guide"
                onActionPress={() => console.log("View Guide")}
              />
            </ScrollView>
          </View>
        </View>
      )}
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

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    top: 30,
  },

  logoText: {
    ...typography.title2,
    fontWeight: "700",
  },

  logoPrimaryText: {
    ...typography.title2,
    color: colors.primary,
    fontWeight: "700",
  },

  lowerContainerArea: {
    flex: 7.7,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },
  scanQRContainerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  scanQRContainerHeaderLeft: {
    width: "70%",
  },
  qrCodeContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
  },
  customCodeContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "90%",
    backgroundColor: colors.primaryLight,
    alignSelf: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  customCodeContainerLeft: {
    width: "70%",
    borderRightWidth: 1,
    borderRightColor: colors.border,
    paddingRight: 10,
  },
  customCodeContainerRight: {},
});
