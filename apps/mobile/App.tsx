import "react-native-gesture-handler";
import React, { useEffect, useRef } from "react";
import { StyleSheet, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { QueryClientProvider } from "@tanstack/react-query";
import * as Notifications from "expo-notifications";

import { RootNavigator } from "./src/navigation/RootNavigator";
import { queryClient } from "./src/shared/services/api/queryClient";
import { ToastHost } from "./src/shared/components/Toast";
import { handleNotificationResponse, registerNotificationCategories } from "./src/shared/services/notifications";
import { colors } from "./src/theme";
import { APP_NAME } from "@trustpe/constants";

export default function App() {
  const responseListener = useRef<Notifications.EventSubscription | null>(null);

  useEffect(() => {
    registerNotificationCategories();

    responseListener.current = Notifications.addNotificationResponseReceivedListener(handleNotificationResponse);

    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        handleNotificationResponse(response);
      }
    });

    console.log(`${APP_NAME} app started`);

    return () => {
      responseListener.current?.remove();
    };
  }, []);

  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <QueryClientProvider client={queryClient}>
          <View style={styles.flex}>
            <RootNavigator />
            <ToastHost />
          </View>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
