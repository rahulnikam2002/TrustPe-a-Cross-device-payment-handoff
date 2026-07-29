import React, { useEffect, useState } from 'react';
import { Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';

import { colors, radius, spacing, typography } from '../../../theme';
import { Button, LoadingOverlay } from '../../../shared/components';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { useGeneratePairingCode, usePairingStatus } from '../hooks/usePairing';
import { toast } from '../../../shared/store/toastStore';
import { getErrorMessage } from '../../../shared/services/api/client';
import { RootStackParamList } from '../../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'PairDevice'>;

const CODE_TTL_SECONDS = 5 * 60;

export function PairDeviceScreen() {
    const navigation = useNavigation<Nav>();
    const queryClient = useQueryClient();
    const deviceId = useDeviceStore((state) => state.deviceId);

    const { mutateAsync, data: pairing, isPending } = useGeneratePairingCode();
    const [secondsLeft, setSecondsLeft] = useState(CODE_TTL_SECONDS);
    const [paired, setPaired] = useState(false);

    const { data: status } = usePairingStatus(pairing?.pairingCode ?? null, !paired);

    const generateCode = async () => {
        if (!deviceId) return;
        setPaired(false);
        setSecondsLeft(CODE_TTL_SECONDS);
        try {
            await mutateAsync(deviceId);
        } catch (error) {
            toast.error(getErrorMessage(error, 'Failed to generate pairing code.'));
        }
    };

    useEffect(() => {
        generateCode();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (!pairing || paired) return;
        const timer = setInterval(() => {
            setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);
        return () => clearInterval(timer);
    }, [pairing, paired]);

    useEffect(() => {
        if (status?.paired && !paired) {
            setPaired(true);
            queryClient.invalidateQueries({ queryKey: ['devices', 'mine', deviceId] });
            toast.success('Device paired successfully');
            setTimeout(() => navigation.goBack(), 1200);
        }
    }, [status, paired, deviceId, navigation, queryClient]);

    const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
    const seconds = String(secondsLeft % 60).padStart(2, '0');
    const expired = secondsLeft === 0;

    const handleCopy = async () => {
        if (!pairing) return;
        await Clipboard.setStringAsync(pairing.pairingCode);
        toast.info('Code copied to clipboard');
    };

    const handleShare = async () => {
        if (!pairing) return;
        await Share.share({ message: `Use this code to pair your RemotePay device: ${pairing.pairingCode}` });
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <LoadingOverlay visible={isPending && !pairing} message="Generating code…" />

            <View style={styles.content}>
                <Text style={typography.title2}>Pair New Device</Text>
                <Text style={[typography.body, styles.subtitle]}>
                    Enter this code on the device you want to pair within the time limit.
                </Text>

                <View style={styles.codeCard}>
                    {paired ? (
                        <View style={styles.successWrap}>
                            <Ionicons name="checkmark-circle" size={56} color={colors.success} />
                            <Text style={[typography.title3, styles.successText]}>Paired!</Text>
                        </View>
                    ) : (
                        <>
                            <Text style={styles.code}>{pairing?.pairingCode ?? '------'}</Text>
                            <Text style={[typography.footnote, expired && styles.expiredText]}>
                                {expired ? 'Code expired' : `Expires in ${minutes}:${seconds}`}
                            </Text>
                        </>
                    )}
                </View>

                {!paired && (
                    <View style={styles.actionsRow}>
                        <Button title="Copy" variant="secondary" icon="copy-outline" size="md" onPress={handleCopy} style={styles.actionButton} />
                        <Button title="Share" variant="secondary" icon="share-social-outline" size="md" onPress={handleShare} style={styles.actionButton} />
                    </View>
                )}

                {!paired && (
                    <Button
                        title={expired ? 'Generate New Code' : 'Refresh Code'}
                        variant="ghost"
                        icon="refresh"
                        onPress={generateCode}
                        style={styles.refreshButton}
                    />
                )}
            </View>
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
    codeCard: {
        backgroundColor: colors.card,
        borderRadius: radius.xl,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        paddingVertical: spacing.xxxl,
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    code: {
        fontSize: 44,
        fontWeight: '700',
        letterSpacing: 8,
        color: colors.primary,
        marginBottom: spacing.sm,
    },
    expiredText: {
        color: colors.danger,
    },
    successWrap: {
        alignItems: 'center',
        gap: spacing.xs,
    },
    successText: {
        color: colors.success,
    },
    actionsRow: {
        flexDirection: 'row',
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    actionButton: {
        flex: 1,
    },
    refreshButton: {
        marginTop: spacing.xxs,
    },
});
