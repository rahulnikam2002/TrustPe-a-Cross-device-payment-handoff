import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { QRScannerScreen } from "../features/payment/screens/QRScannerScreen";
import { AmountScreen } from "../features/payment/screens/AmountScreen";
import { ApprovalScreen } from "../features/payment/screens/ApprovalScreen";
import { PaymentDetailsScreen } from "../features/history/screens/PaymentDetailsScreen";
import { PairDeviceScreen } from "../features/devices/screens/PairDeviceScreen";
import { JoinDeviceScreen } from "../features/devices/screens/JoinDeviceScreen";
import { ProfileScreen } from "../features/settings/screens/ProfileScreen";
import { AboutScreen } from "../features/settings/screens/AboutScreen";
import { MainTabs } from "./MainTabs";
import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Main" component={MainTabs} />
      <Stack.Screen name="Scanner" component={QRScannerScreen} />
      <Stack.Screen name="Amount" component={AmountScreen} />
      <Stack.Screen
        name="Approval"
        component={ApprovalScreen}
        options={{ presentation: "modal", gestureEnabled: false }}
      />
      <Stack.Screen
        name="PaymentDetails"
        component={PaymentDetailsScreen}
        options={{ headerShown: true, title: "Payment Details" }}
      />
      <Stack.Screen
        name="PairDevice"
        component={PairDeviceScreen}
        options={{ headerShown: true, title: "Pair Device" }}
      />
      <Stack.Screen
        name="JoinDevice"
        component={JoinDeviceScreen}
        options={{ headerShown: true, title: "Join Device" }}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ headerShown: true, title: "Profile" }} />
      <Stack.Screen name="About" component={AboutScreen} options={{ headerShown: true, title: "About" }} />
    </Stack.Navigator>
  );
}
