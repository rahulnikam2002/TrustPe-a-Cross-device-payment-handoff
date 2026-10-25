import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { QRScannerScreen } from "../features/payment/screens/QRScannerScreen";
import { AmountScreen } from "../features/payment/screens/AmountScreen";
import { ApprovalScreen } from "../features/payment/screens/ApprovalScreen";
// import { PaymentDetailsScreen } from "../features/history/screens/PaymentDetailsScreen";
import { ProfileScreen } from "../features/settings/screens/ProfileScreen";
import { AboutScreen } from "../features/settings/screens/AboutScreen";
import { DeviceRegisterScreen } from "../features/devices/screens/DeviceRegister";
import { RegisterDeviceInformation } from "../features/devices/screens/RegisterDeviceInformation";
import { MainTabs } from "./MainTabs";
import { RootStackParamList } from "./types";
import { PrimaryDevicePairingScreen } from "../features/devices/screens/PrimaryDevicePairing";
import { PaymentDevicePairingScreen } from "../features/devices/screens/PaymentDevicePairing";
import { EnterUPIIDScreen } from "../features/payment/screens/EnterUPI.screen";
import { PaymentDetailsScreen } from "../features/payment/screens/PaymentDetails.screen";
import { PaymentRequestPendingScreen } from "../features/payment/screens/PaymentRequestPendingScreen";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function DeviceRegisterNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DeviceRegister" component={DeviceRegisterScreen} />
      <Stack.Screen name="RegisterDeviceInformation" component={RegisterDeviceInformation} />
    </Stack.Navigator>
  );
}

type AppNavigatorProps = {
  shouldShowDeviceRegistrationScreen?: boolean;
};

export function AppNavigator({ shouldShowDeviceRegistrationScreen = true }: AppNavigatorProps) {
  return (
    <Stack.Navigator
      initialRouteName={shouldShowDeviceRegistrationScreen ? "DeviceRegisterStack" : "Main"}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name="DeviceRegisterStack" component={DeviceRegisterNavigator} />

      {/* <Stack.Screen name="PrimaryDevicePairing" component={PrimaryDevicePairingScreen} /> */}
      <Stack.Screen name="PrimaryDevicePairing" component={PrimaryDevicePairingScreen} />
      <Stack.Screen name="PaymentDevicePairing" component={PaymentDevicePairingScreen} />
      <Stack.Screen name="EnterUPIID" component={EnterUPIIDScreen} />
      <Stack.Screen name="PaymentDetails" component={PaymentDetailsScreen} />
      <Stack.Screen name="PaymentRequestPending" component={PaymentRequestPendingScreen} />

      <Stack.Screen name="Main" component={MainTabs} />

      <Stack.Screen name="Scanner" component={QRScannerScreen} />

      <Stack.Screen name="Amount" component={AmountScreen} />

      <Stack.Screen
        name="Approval"
        component={ApprovalScreen}
        options={{
          presentation: "modal",
          gestureEnabled: false,
        }}
      />

      {/* <Stack.Screen
        name="PaymentDetails"
        component={PaymentDetailsScreen}
        options={{
          headerShown: true,
          title: "Payment Details",
        }}
      /> */}

      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          headerShown: true,
          title: "Profile",
        }}
      />

      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          headerShown: true,
          title: "About",
        }}
      />
    </Stack.Navigator>
  );
}
