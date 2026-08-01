import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';

import { colors, spacing, typography } from '../../../theme';
import { Button, DismissKeyboardView, OTPInput } from '../../../shared/components';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { useConnectPairing } from '../hooks/usePairing';
import { toast } from '../../../shared/store/toastStore';
import { getErrorMessage } from '../../../shared/services/api/client';
import { RootStackParamList } from '../../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'JoinDevice'>;

export function JoinDeviceScreen() {
    const navigation = useNavigation<Nav>();
    const queryClient = useQueryClient();
    const [code, setCode] = useState('');
    const [success, setSuccess] = useState(false);
    const deviceId = useDeviceStore((state) => state.deviceId);
    const deviceType = useDeviceStore((state) => state.deviceType);
    const deviceName = useDeviceStore((state) => state.deviceName);
    const expoPushToken = useDeviceStore((state) => state.expoPushToken);

    const { mutateAsync, isPending } = useConnectPairing();

    const handleConnect = async () => {
        if (code.length !== 6 || !deviceId || !deviceType || !expoPushToken) {
            toast.warning('Enter the 6-digit pairing code.');
            return;
        }

        try {
            await mutateAsync({
                pairingCode: code,
                deviceId,
                deviceType,
                expoPushToken,
                deviceName: deviceName ?? undefined,
            });
            setSuccess(true);
            queryClient.invalidateQueries({ queryKey: ['devices', 'mine', deviceId] });
            toast.success('Device connected successfully');
            setTimeout(() => navigation.goBack(), 1200);
        } catch (error) {
            toast.error(getErrorMessage(error, 'Invalid or expired pairing code.'));
        }
    };

    if (success) {
        return (
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.successWrap}>
                    <Ionicons name="checkmark-circle" size={72} color={colors.success} />
                    <Text style={[typography.title2, styles.successTitle]}>Connected!</Text>
                    <Text style={typography.body}>Your devices are now paired.</Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <DismissKeyboardView style={styles.content}>
                <Text style={typography.title2}>Join Device</Text>
                <Text style={[typography.body, styles.subtitle]}>
                    Enter the 6-digit code displayed on the primary device.
                </Text>

                <OTPInput value={code} onChange={setCode} />

                <Button
                    title="Connect"
                    onPress={handleConnect}
                    loading={isPending}
                    disabled={code.length !== 6}
                    style={styles.connectButton}
                />
            </DismissKeyboardView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    subtitle: {
        color: colors.textSecondary,
        marginTop: spacing.xxs,
        marginBottom: spacing.xxl,
    },
    connectButton: {
        marginTop: spacing.xxl,
        paddingBottom: 50

    },
    successWrap: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.xs,
    },
    successTitle: {
        marginTop: spacing.sm,
    },
});
