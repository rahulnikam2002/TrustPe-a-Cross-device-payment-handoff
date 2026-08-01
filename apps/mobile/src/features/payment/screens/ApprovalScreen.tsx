import React, { useState } from 'react';
import { Alert, Linking, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { PaymentStatus } from '../../../types';
import { colors, radius, spacing, typography } from '../../../theme';
import { Button, Card } from '../../../shared/components';
import { toast } from '../../../shared/store/toastStore';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { useUpdatePaymentStatus } from '../hooks/usePayment';
import { buildUpiUri } from '../../../shared/utils/upiParser';
import { formatCurrency, formatTime } from '../../../shared/utils/formatters';
import { getErrorMessage } from '../../../shared/services/api/client';
import { RootStackParamList } from '../../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Approval'>;
type ApprovalRoute = RouteProp<RootStackParamList, 'Approval'>;

export function ApprovalScreen() {
    const navigation = useNavigation<Nav>();
    const route = useRoute<ApprovalRoute>();
    const { payload } = route.params;
    const deviceName = useDeviceStore((state) => state.deviceName);
    const deviceId = useDeviceStore((state) => state.deviceId);

    const { mutateAsync, isPending } = useUpdatePaymentStatus();
    const [action, setAction] = useState<'approve' | 'reject' | null>(null);

    const requestTime = payload.requestTime ? formatTime(payload.requestTime) : formatTime(new Date());

    const goBack = () => {
        if (navigation.canGoBack()) {
            navigation.goBack();
        } else {
            navigation.navigate('Main');
        }
    };

    const handleApprove = async () => {
        setAction('approve');
        try {
            const upiUri = buildUpiUri({
                upiId: payload.upiId,
                merchantName: payload.merchantName,
                amount: parseFloat(payload.amount),
                note: payload.note,
            });

            await mutateAsync({
                paymentRequestId: payload.paymentRequestId,
                status: PaymentStatus.APPROVED,
                approvedBy: deviceName ?? undefined,
                deviceId: deviceId ?? undefined,
            });

            await Linking.openURL(upiUri);
            goBack();
        } catch (err) {
            Alert.alert('Error', getErrorMessage(err, 'Could not open UPI app. Make sure a UPI app is installed.'));
        } finally {
            setAction(null);
        }
    };

    const handleReject = async () => {
        setAction('reject');
        try {
            await mutateAsync({
                paymentRequestId: payload.paymentRequestId,
                status: PaymentStatus.REJECTED,
                deviceId: deviceId ?? undefined,
            });
            toast.info('Payment request rejected');
            goBack();
        } catch (err) {
            toast.error(getErrorMessage(err, 'Failed to update status.'));
        } finally {
            setAction(null);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <View style={styles.header}>
                <View style={styles.badge}>
                    <Ionicons name="flash" size={14} color={colors.primary} />
                    <Text style={[typography.caption, { color: colors.primary }]}>REMOTE PAYMENT REQUEST</Text>
                </View>
            </View>

            <Card style={styles.card} elevation="lg">
                <Text style={[typography.footnote, styles.merchantLabel]}>{payload.merchantName}</Text>
                <Text style={typography.amount}>{formatCurrency(parseFloat(payload.amount) || 0)}</Text>

                <View style={styles.divider} />

                <View style={styles.detailRow}>
                    <Text style={typography.footnote}>UPI ID</Text>
                    <Text style={typography.bodyMedium}>{payload.upiId}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={typography.footnote}>Requested at</Text>
                    <Text style={typography.bodyMedium}>{requestTime}</Text>
                </View>
                {payload.note ? (
                    <View style={styles.detailRow}>
                        <Text style={typography.footnote}>Note</Text>
                        <Text style={typography.bodyMedium}>{payload.note}</Text>
                    </View>
                ) : null}
            </Card>

            <View style={styles.actions}>
                <Button
                    title="Approve & Pay"
                    icon="checkmark-circle"
                    onPress={handleApprove}
                    loading={isPending && action === 'approve'}
                    disabled={isPending && action === 'reject'}
                />
                <Button
                    title="Reject"
                    variant="danger"
                    icon="close-circle"
                    onPress={handleReject}
                    loading={isPending && action === 'reject'}
                    disabled={isPending && action === 'approve'}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        padding: spacing.lg,
        justifyContent: 'center',
    },
    header: {
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: colors.primaryLight,
        paddingHorizontal: spacing.sm,
        paddingVertical: 6,
        borderRadius: radius.full,
    },
    card: {
        alignItems: 'center',
        paddingVertical: spacing.xl,
        marginBottom: spacing.xl,
    },
    merchantLabel: {
        marginBottom: spacing.xxs,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: colors.border,
        width: '100%',
        marginVertical: spacing.lg,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        marginBottom: spacing.sm,
    },
    actions: {
        gap: spacing.sm,
    },
});
