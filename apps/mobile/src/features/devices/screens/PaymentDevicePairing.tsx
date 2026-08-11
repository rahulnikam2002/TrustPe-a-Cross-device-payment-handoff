import { ScrollView, StyleSheet, View } from "react-native";
import { colors, spacing } from "../../../theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { DeviceHeader } from "../components/DeviceHeader";
import MobilePaymentIcon from "../../../../assets/mobile/payments_mobile.svg";
import { CallOut } from "../../../shared/components/Callout";
import { SceneMap, TabBar, TabView } from "react-native-tab-view";
import { ScanToPair } from "../components/ScanToPair";
import { EnterCodeToPair } from "../components/EnterCodeToPair";
import { useRef, useState } from "react";
import { Spacer } from "../../../shared/components/Spacer";
import { BottomSheetHandle, Card } from "../../../shared/components";
import { Ionicons } from "@expo/vector-icons";
import { DevicePairRelationship } from "@trustpe/types";
import { useDevicePairing } from "../hooks/useDevicePairing";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { useAuthStore } from "../../../shared/store/authStore";

export const PaymentDevicePairingScreen = () => {
  const [index, setIndex] = useState(0);
  const { mutate, isPending } = useDevicePairing();
  const deviceDetails = useDeviceStore((state) => state);
  const auth = useAuthStore((state) => state);

  const handlePairDevice = (pairCode: string, relationShip: DevicePairRelationship) => {
    console.log("Pairing device with code:", pairCode, "and relationship:", relationShip);
    if (!deviceDetails.deviceId) {
      auth.logout();
      return;
    }
    mutate({
      pairCode: pairCode,
      relationship: relationShip,
      paymentDeviceId: deviceDetails.deviceId ?? "",
    });
  };

  const [routes] = useState([
    {
      key: "scanToPair",
      title: "Scan to Pair",
    },
    {
      key: "codeToPair",
      title: "Enter Code to Pair",
    },
  ]);

  const renderScene = SceneMap({
    scanToPair: () => <ScanToPair onDevicePairing={handlePairDevice} isPairingInProgess={isPending} />,
    codeToPair: () => <EnterCodeToPair onDevicePairing={handlePairDevice} isPairingInProgess={isPending} />,
  });

  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View
        style={[
          styles.upperContainerBanner,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        <DeviceHeader
          title="Pair with Primary Device"
          description="Scan the QR or enter the pairing code shown on your primary device to pair with it."
          needBackButton
          Icon={MobilePaymentIcon}
        />
      </View>

      {/* CONTENT */}
      <View style={styles.lowerContainerArea}>
        <ScrollView showsVerticalScrollIndicator={false} nestedScrollEnabled>
          <CallOut
            iconName="shield-checkmark-sharp"
            title="Paired device can send you payment requests"
            description="Your device will be connected directly to your trusted Primary device. No one else can access or send you payments requests."
          />

          <Spacer size={15} />

          <Card style={styles.tabViewContainer}>
            <TabView
              navigationState={{
                index,
                routes,
              }}
              renderScene={renderScene}
              onIndexChange={setIndex}
              swipeEnabled
              options={{
                scanToPair: {
                  icon: ({ focused, color, size }) => (
                    <Ionicons name={focused ? "qr-code" : "qr-code"} size={18} color={color} />
                  ),
                },

                codeToPair: {
                  icon: ({ focused, color, size }) => (
                    <Ionicons name={focused ? "keypad" : "keypad"} size={18} color={color} />
                  ),
                },
              }}
              renderTabBar={(props) => (
                <TabBar
                  {...props}
                  style={styles.tabBar}
                  indicatorStyle={styles.tabIndicator}
                  activeColor={colors.primary}
                  inactiveColor={colors.textSecondary}
                  tabStyle={styles.tabStyle}
                  pressColor="transparent"
                  pressOpacity={0.7}
                />
              )}
            />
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
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  upperContainerBanner: {
    flex: 2.3,
  },

  lowerContainerArea: {
    flex: 7.7,
    backgroundColor: colors.background,
    padding: spacing.lg,
  },

  tabViewContainer: {
    height: 400,
  },

  tabStyle: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  tabIndicator: {
    backgroundColor: colors.primary,
  },
  tabBar: {
    backgroundColor: colors.white,
  },
});
