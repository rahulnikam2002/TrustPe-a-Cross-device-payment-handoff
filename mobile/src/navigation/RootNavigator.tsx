import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';

import { colors } from '../theme';
import { useDeviceStore } from '../shared/store/deviceStore';
import { SplashScreen } from '../features/onboarding/screens/SplashScreen';
import { DeviceSetupScreen } from '../features/onboarding/screens/DeviceSetupScreen';
import { QRScannerScreen } from '../features/payment/screens/QRScannerScreen';
import { AmountScreen } from '../features/payment/screens/AmountScreen';
import { ApprovalScreen } from '../features/payment/screens/ApprovalScreen';
import { PaymentDetailsScreen } from '../features/history/screens/PaymentDetailsScreen';
import { PairDeviceScreen } from '../features/devices/screens/PairDeviceScreen';
import { JoinDeviceScreen } from '../features/devices/screens/JoinDeviceScreen';
import { ProfileScreen } from '../features/settings/screens/ProfileScreen';
import { AboutScreen } from '../features/settings/screens/AboutScreen';
import { MainTabs } from './MainTabs';
import { navigationRef } from './navigationRef';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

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
        regular: { fontFamily: 'System', fontWeight: '400' as const },
        medium: { fontFamily: 'System', fontWeight: '500' as const },
        bold: { fontFamily: 'System', fontWeight: '700' as const },
        heavy: { fontFamily: 'System', fontWeight: '800' as const },
    },
};

const linking = {
    prefixes: ['remotepay://'],
    config: {
        screens: {
            Main: {
                screens: {
                    Home: 'home',
                    History: 'history',
                    Devices: 'devices',
                    Settings: 'settings',
                },
            },
            PaymentDetails: 'payments/:paymentRequestId',
            Approval: 'approval',
            PairDevice: 'devices/pair',
            JoinDevice: 'devices/join',
        },
    },
};

export function RootNavigator() {
    const isHydrated = useDeviceStore((state) => state.isHydrated);
    const deviceId = useDeviceStore((state) => state.deviceId);

    if (!isHydrated) {
        return <SplashScreen />;
    }

    return (
        <NavigationContainer ref={navigationRef} theme={navTheme} linking={linking}>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {!deviceId ? (
                    <Stack.Screen name="Setup" component={DeviceSetupScreen} />
                ) : (
                    <>
                        <Stack.Screen name="Main" component={MainTabs} />
                        <Stack.Screen name="Scanner" component={QRScannerScreen} />
                        <Stack.Screen name="Amount" component={AmountScreen} />
                        <Stack.Screen
                            name="Approval"
                            component={ApprovalScreen}
                            options={{ presentation: 'modal', gestureEnabled: false }}
                        />
                        <Stack.Screen
                            name="PaymentDetails"
                            component={PaymentDetailsScreen}
                            options={{ headerShown: true, title: 'Payment Details' }}
                        />
                        <Stack.Screen
                            name="PairDevice"
                            component={PairDeviceScreen}
                            options={{ headerShown: true, title: 'Pair Device' }}
                        />
                        <Stack.Screen
                            name="JoinDevice"
                            component={JoinDeviceScreen}
                            options={{ headerShown: true, title: 'Join Device' }}
                        />
                        <Stack.Screen
                            name="Profile"
                            component={ProfileScreen}
                            options={{ headerShown: true, title: 'Profile' }}
                        />
                        <Stack.Screen name="About" component={AboutScreen} options={{ headerShown: true, title: 'About' }} />
                    </>
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
