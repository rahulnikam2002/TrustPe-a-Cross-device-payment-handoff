import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../../../theme';
import { Card, StatusChip } from '../../../shared/components';
import { formatCurrency, formatDate, formatTime } from '../../../shared/utils/formatters';
import { PaymentRequest } from '../../../types';

interface PaymentListItemProps {
    item: PaymentRequest;
    onPress: () => void;
}

export function PaymentListItem({ item, onPress }: PaymentListItemProps) {
    return (
        <Card onPress={onPress} style={styles.card}>
            <View style={styles.row}>
                <View style={styles.iconWrap}>
                    <Ionicons name="storefront-outline" size={20} color={colors.primary} />
                </View>
                <View style={styles.info}>
                    <Text style={typography.headline} numberOfLines={1}>
                        {item.merchantName}
                    </Text>
                    <Text style={typography.footnote}>
                        {formatDate(item.createdAt)} · {formatTime(item.createdAt)}
                    </Text>
                </View>
                <View style={styles.amountColumn}>
                    <Text style={typography.bodyMedium}>{formatCurrency(item.amount)}</Text>
                    <StatusChip status={item.status} size="sm" />
                </View>
            </View>
        </Card>
    );
}

const styles = StyleSheet.create({
    card: {
        marginBottom: spacing.sm,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    iconWrap: {
        width: 40,
        height: 40,
        borderRadius: radius.md,
        backgroundColor: colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    info: {
        flex: 1,
    },
    amountColumn: {
        alignItems: 'flex-end',
        gap: spacing.xxs,
    },
});
