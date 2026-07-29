import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../../../theme';
import { EmptyState, Skeleton, StatusChip } from '../../../shared/components';
import { usePaymentDetails } from '../hooks/useHistory';
import { formatCurrency, formatDate, formatTime } from '../../../shared/utils/formatters';
import { RootStackParamList } from '../../../navigation/types';

type DetailsRoute = RouteProp<RootStackParamList, 'PaymentDetails'>;

export function PaymentDetailsScreen() {
    const route = useRoute<DetailsRoute>();
    const { paymentRequestId } = route.params;
    const { data, isLoading, isError, refetch } = usePaymentDetails(paymentRequestId);

    if (isLoading) {
        return (
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <View style={styles.content}>
                    <Skeleton width="50%" height={16} />
                    <View style={{ height: 12 }} />
                    <Skeleton width="70%" height={36} />
                    <View style={{ height: 24 }} />
                    <Skeleton height={140} borderRadius={radius.lg} />
                </View>
            </SafeAreaView>
        );
    }

    if (isError || !data) {
        return (
            <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
                <EmptyState
                    icon="alert-circle-outline"
                    title="Couldn't load details"
                    description="This payment request could not be found."
                    actionLabel="Retry"
                    onAction={() => refetch()}
                />
            </SafeAreaView>
        );
    }

    const rows: Array<{ label: string; value: string; icon: keyof typeof Ionicons.glyphMap }> = [
        { label: 'Merchant', value: data.merchantName, icon: 'storefront-outline' },
        { label: 'UPI ID', value: data.upiId, icon: 'card-outline' },
        { label: 'Payment Mode', value: data.paymentMode, icon: 'wallet-outline' },
        { label: 'Date', value: formatDate(data.createdAt), icon: 'calendar-outline' },
        { label: 'Time', value: formatTime(data.createdAt), icon: 'time-outline' },
        { label: 'Approved By', value: data.approvedBy ?? '—', icon: 'person-outline' },
        { label: 'Device', value: data.deviceId ?? '—', icon: 'phone-portrait-outline' },
        { label: 'Request ID', value: data._id, icon: 'document-text-outline' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={typography.footnote}>Payment Amount</Text>
                <Text style={typography.amount}>{formatCurrency(data.amount)}</Text>
                <View style={styles.statusRow}>
                    <StatusChip status={data.status} />
                </View>

                <View style={styles.card}>
                    {rows.map((row, index) => (
                        <View key={row.label} style={[styles.row, index === rows.length - 1 && styles.rowLast]}>
                            <View style={styles.rowIcon}>
                                <Ionicons name={row.icon} size={16} color={colors.primary} />
                            </View>
                            <Text style={[typography.footnote, styles.rowLabel]}>{row.label}</Text>
                            <Text style={[typography.bodyMedium, styles.rowValue]} numberOfLines={1}>
                                {row.value}
                            </Text>
                        </View>
                    ))}
                </View>

                {data.note ? (
                    <View style={styles.noteCard}>
                        <Text style={typography.caption}>NOTE</Text>
                        <Text style={typography.body}>{data.note}</Text>
                    </View>
                ) : null}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.lg,
        paddingBottom: spacing.xxxl,
    },
    statusRow: {
        marginTop: spacing.sm,
        marginBottom: spacing.xl,
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        paddingHorizontal: spacing.md,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: spacing.sm,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
        gap: spacing.sm,
    },
    rowLast: {
        borderBottomWidth: 0,
    },
    rowIcon: {
        width: 28,
        height: 28,
        borderRadius: radius.sm,
        backgroundColor: colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    rowLabel: {
        flex: 1,
    },
    rowValue: {
        maxWidth: '50%',
        textAlign: 'right',
    },
    noteCard: {
        marginTop: spacing.lg,
        padding: spacing.md,
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        gap: spacing.xxs,
    },
});
