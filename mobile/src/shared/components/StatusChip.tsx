import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';

export type StatusChipStatus =
    | 'PENDING'
    | 'DELIVERED'
    | 'APPROVED'
    | 'OPENED'
    | 'REJECTED'
    | 'EXPIRED'
    | 'CANCELLED';

interface StatusChipConfig {
    label: string;
    bg: string;
    fg: string;
    dot: string;
}

const CONFIG: Record<StatusChipStatus, StatusChipConfig> = {
    PENDING: { label: 'Pending', bg: colors.warningLight, fg: '#B45309', dot: colors.warning },
    DELIVERED: { label: 'Pending', bg: colors.warningLight, fg: '#B45309', dot: colors.warning },
    APPROVED: { label: 'Approved', bg: colors.successLight, fg: '#15803D', dot: colors.success },
    OPENED: { label: 'Approved', bg: colors.successLight, fg: '#15803D', dot: colors.success },
    REJECTED: { label: 'Rejected', bg: colors.dangerLight, fg: '#B91C1C', dot: colors.danger },
    EXPIRED: { label: 'Expired', bg: colors.neutralLight, fg: colors.textSecondary, dot: colors.textTertiary },
    CANCELLED: { label: 'Cancelled', bg: colors.neutralLight, fg: colors.textSecondary, dot: colors.textTertiary },
};

interface StatusChipProps {
    status: StatusChipStatus | string;
    size?: 'sm' | 'md';
}

export function StatusChip({ status, size = 'md' }: StatusChipProps) {
    const config = CONFIG[status as StatusChipStatus] ?? {
        label: status,
        bg: colors.neutralLight,
        fg: colors.textSecondary,
        dot: colors.textTertiary,
    };

    return (
        <View style={[styles.chip, { backgroundColor: config.bg }, size === 'sm' && styles.chipSm]}>
            <View style={[styles.dot, { backgroundColor: config.dot }]} />
            <Text style={[styles.label, { color: config.fg }, size === 'sm' && styles.labelSm]}>
                {config.label}
            </Text>
        </View>
    );
}

interface BadgeProps {
    label: string;
    color?: string;
    backgroundColor?: string;
}

export function Badge({ label, color = colors.primary, backgroundColor = colors.primaryLight }: BadgeProps) {
    return (
        <View style={[styles.badge, { backgroundColor }]}>
            <Text style={[styles.badgeLabel, { color }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        paddingHorizontal: spacing.sm,
        paddingVertical: 6,
        borderRadius: radius.full,
        gap: 6,
    },
    chipSm: {
        paddingHorizontal: spacing.xs,
        paddingVertical: 4,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
    },
    labelSm: {
        fontSize: 11,
    },
    badge: {
        paddingHorizontal: spacing.sm,
        paddingVertical: 4,
        borderRadius: radius.full,
        alignSelf: 'flex-start',
    },
    badgeLabel: {
        fontSize: 12,
        fontWeight: '600',
    },
});
