import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';

import { DeviceType } from '../../../types';
import { colors, radius, spacing, typography } from '../../../theme';
import { Button } from '../../../shared/components';
import { toast } from '../../../shared/store/toastStore';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { deviceApi } from '../../../shared/services/api/device.api';
import { generateDeviceId } from '../../../shared/utils/deviceId';
import { getErrorMessage } from '../../../shared/services/api/client';

const OPTIONS: Array<{
    type: DeviceType;
    title: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
}> = [
        {
            type: DeviceType.PRIMARY,
            title: 'Primary Device',
            description: 'Scan merchant QR codes and send payment requests',
            icon: 'qr-code-outline',
        },
        {
            type: DeviceType.PAYMENT,
            title: 'Payment Device',
            description: 'Receive requests and complete payments in your UPI app',
            icon: 'phone-portrait-outline',
        },
    ];

export function DeviceSetupScreen() {
    const [selected, setSelected] = useState<DeviceType | null>(null);
    const [loading, setLoading] = useState(false);
    const setDevice = useDeviceStore((state) => state.setDevice);

    const handleContinue = async () => {
        if (!selected) {
            toast.warning('Select a device type to continue.');
            return;
        }

        setLoading(true);
        try {
            const { status } = await Notifications.requestPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission Required', 'Notification permission is required to continue.');
                return;
            }

            const projectId = Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
            if (!projectId) {
                throw new Error('EAS Project ID not found.');
            }

            const { data: expoPushToken } = await Notifications.getExpoPushTokenAsync({ projectId });
            const deviceId = generateDeviceId();
            const deviceName = selected === DeviceType.PRIMARY ? "Rahul's iPhone" : "Rahul's Android";

            await deviceApi.register({
                deviceId,
                deviceType: selected,
                expoPushToken,
                deviceName,
                platform: Constants.platform?.ios ? 'ios' : 'android',
            });

            setDevice({ deviceId, deviceType: selected, deviceName, expoPushToken });
            toast.success('Device registered successfully');
        } catch (error) {
            toast.error(getErrorMessage(error, 'Unable to register this device. Please try again.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <Text style={typography.title1}>Select Device Type</Text>
                <Text style={[typography.body, styles.subtitle]}>
                    Choose how this device will be used in your payment handoff flow.
                </Text>
            </View>

            <View style={styles.options}>
                {OPTIONS.map((option) => {
                    const isSelected = selected === option.type;
                    return (
                        <View
                            key={option.type}
                            style={[styles.option, isSelected && styles.optionSelected]}
                            onTouchEnd={() => setSelected(option.type)}
                        >
                            <View style={[styles.iconWrap, isSelected && styles.iconWrapSelected]}>
                                <Ionicons name={option.icon} size={22} color={isSelected ? colors.white : colors.primary} />
                            </View>
                            <View style={styles.optionText}>
                                <Text style={typography.headline}>{option.title}</Text>
                                <Text style={[typography.footnote, styles.optionDesc]}>{option.description}</Text>
                            </View>
                            {isSelected && <Ionicons name="checkmark-circle" size={22} color={colors.primary} />}
                        </View>
                    );
                })}
            </View>

            <Button title="Continue" onPress={handleContinue} loading={loading} disabled={!selected} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.xl,
        justifyContent: 'center',
    },
    header: {
        marginBottom: spacing.xxl,
    },
    subtitle: {
        color: colors.textSecondary,
        marginTop: spacing.xxs,
    },
    options: {
        gap: spacing.md,
        marginBottom: spacing.xxl,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: radius.lg,
        padding: spacing.md,
        backgroundColor: colors.card,
        gap: spacing.sm,
    },
    optionSelected: {
        borderColor: colors.primary,
        backgroundColor: colors.primaryLight,
    },
    iconWrap: {
        width: 44,
        height: 44,
        borderRadius: radius.md,
        backgroundColor: colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconWrapSelected: {
        backgroundColor: colors.primary,
    },
    optionText: {
        flex: 1,
    },
    optionDesc: {
        marginTop: 2,
    },
});
