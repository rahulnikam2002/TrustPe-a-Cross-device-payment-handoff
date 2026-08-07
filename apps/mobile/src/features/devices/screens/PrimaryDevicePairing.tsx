import { ScrollView, StyleSheet, Text, View } from "react-native";
import { colors, spacing, typography } from "../../../theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DeviceHeader } from "../components/DeviceHeader";
import MobilePaymentIcon from "../../../../assets/mobile/payments_mobile.svg";
import { CallOut } from "../../../shared/components/Callout";

export const PrimaryDevicePairingScreen = () => {
  const insets = useSafeAreaInsets();
  return (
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
        </ScrollView>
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
});
