import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../theme";
import { HomeScreen } from "../features/payment/screens/HomeScreen";
import { PaymentHistoryScreen } from "../features/history/screens/PaymentHistoryScreen";
import { SettingsScreen } from "../features/settings/screens/SettingsScreen";
import { MainTabParamList } from "./types";
import { QRScannerScreen } from "../features/payment/screens/QRScannerScreen";
import { PaymentScanner } from "../features/payment/screens/PaymentScanner";
import { PaymentDetailsScreen } from "../features/payment/screens/PaymentDetails.screen";
import { PaymentRequestPendingScreen } from "../features/payment/screens/PaymentRequestPendingScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  Home: "home",
  History: "time",
  Devices: "phone-portrait",
  Settings: "settings",
  Scan: "qr-code",
};

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textTertiary,

        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.card,
          height: 60,
          paddingBottom: 60,
          paddingTop: 8,

          // Hide bottom tab on Scan
          display: route.name === "Scan" ? "none" : "flex",
        },

        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },

        tabBarIcon: ({ color, size, focused }) => (
          <Ionicons
            name={
              focused
                ? ICONS[route.name as keyof MainTabParamList]
                : (`${ICONS[route.name as keyof MainTabParamList]}-outline` as keyof typeof Ionicons.glyphMap)
            }
            size={size - 2}
            color={color}
          />
        ),
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />

      <Tab.Screen name="History" component={PaymentHistoryScreen} />

      <Tab.Screen name="Scan" component={PaymentScanner} />

      <Tab.Screen name="Devices" component={PaymentRequestPendingScreen} />

      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}
