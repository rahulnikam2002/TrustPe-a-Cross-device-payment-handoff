import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";

import { colors } from "../theme";
import { useAppReady } from "../shared/hooks/useAppReady";
import { useAuthStore } from "../shared/store/authStore";
import { SplashScreen } from "../features/onboarding/screens/SplashScreen";
import { AuthNavigator } from "./AuthNavigator";
import { AppNavigator } from "./AppNavigator";
import { navigationRef } from "./navigationRef";
import { useDeviceStore } from "../shared/store/deviceStore";

const MIN_SPLASH_DURATION_MS = 2000;

const navTheme = {
  dark: false,
  colors: {
    primary: colors.primary,
    background: colors.background,
    card: colors.card,
    text: colors.textPrimary,
    border: colors.border,
    notification: colors.danger,
  },
  fonts: {
    regular: { fontFamily: "System", fontWeight: "400" as const },
    medium: { fontFamily: "System", fontWeight: "500" as const },
    bold: { fontFamily: "System", fontWeight: "700" as const },
    heavy: { fontFamily: "System", fontWeight: "800" as const },
  },
};

const linking = {
  prefixes: ["remotepay://"],
  config: {
    screens: {
      Main: {
        screens: {
          Home: "home",
          History: "history",
          Devices: "devices",
          Settings: "settings",
        },
      },
      PaymentDetails: "payments/:paymentRequestId",
      Approval: "approval",
      PairDevice: "devices/pair",
      JoinDevice: "devices/join",
    },
  },
};

export function RootNavigator() {
  const isAppReady = useAppReady();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const [isMinDurationElapsed, setIsMinDurationElapsed] = useState(false);
  const isDeviceRegistered = (useDeviceStore((state) => state.deviceId)?.length ?? 0) > 0;
  console.log({
    isDeviceRegistered,
    deviceId: useDeviceStore((state) => state.deviceId),
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsMinDurationElapsed(true), MIN_SPLASH_DURATION_MS);
    return () => clearTimeout(timer);
  }, []);

  if (!isAppReady || !isMinDurationElapsed) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer ref={navigationRef} theme={navTheme} linking={linking}>
      {isAuthenticated ? <AppNavigator shouldShowDeviceRegistrationScreen={!isDeviceRegistered} /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
