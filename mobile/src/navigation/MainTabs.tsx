import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme';
import { HomeScreen } from '../features/payment/screens/HomeScreen';
import { HistoryScreen } from '../features/history/screens/HistoryScreen';
import { MyDevicesScreen } from '../features/devices/screens/MyDevicesScreen';
import { SettingsScreen } from '../features/settings/screens/SettingsScreen';
import { MainTabParamList } from './types';
import { QRScannerScreen } from '../features/payment/screens/QRScannerScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

const ICONS: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
    Home: 'home',
    History: 'time',
    Devices: 'phone-portrait',
    Settings: 'settings',
    Scan: 'qr-code',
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
                },
                tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
                tabBarIcon: ({ color, size, focused }) => (
                    <Ionicons
                        name={focused ? ICONS[route.name as keyof MainTabParamList] : (`${ICONS[route.name as keyof MainTabParamList]}-outline` as keyof typeof Ionicons.glyphMap)}
                        size={size - 2}
                        color={color}
                    />
                ),
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="History" component={HistoryScreen} />
            <Tab.Screen name="Scan" component={QRScannerScreen} />
            <Tab.Screen name="Devices" component={MyDevicesScreen} />
            <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
    );
}
