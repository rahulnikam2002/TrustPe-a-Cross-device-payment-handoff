import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../../../theme';
import { Avatar, Badge, Card } from '../../../shared/components';
import { formatRelativeTime } from '../../../shared/utils/formatters';
import { Device, DeviceType } from '../../../types';

interface DeviceCardProps {
    device: Device;
    isCurrentDevice?: boolean;
    onPress?: () => void;
}

export function DeviceCard({ device, isCurrentDevice = false, onPress }: DeviceCardProps) {
    const isOnline = Date.now() - new Date(device.lastActiveAt).getTime() < 3 * 60 * 1000;
    const icon = device.deviceType === DeviceType.PRIMARY ? 'phone-portrait-outline' : 'logo-android';

    return (
        <Card onPress={onPress} style={styles.card}>
            <View style={styles.row}>
                <Avatar icon={icon} size={44} />
                <View style={styles.info}>
                    <View style={styles.nameRow}>
                        <Text style={typography.headline} numberOfLines={1}>
                            {device.name}
                        </Text>
                        {isCurrentDevice && <Badge label="This device" />}
                    </View>
                    <View style={styles.metaRow}>
                        <View style={[styles.dot, { backgroundColor: isOnline ? colors.success : colors.textTertiary }]} />
                        <Text style={typography.footnote}>
                            {isOnline ? 'Online' : `Active ${formatRelativeTime(device.lastActiveAt)}`}
                        </Text>
                        {typeof device.batteryLevel === 'number' && (
                            <>
                                <Text style={typography.footnote}> · </Text>
                                <Ionicons name="battery-half-outline" size={14} color={colors.textSecondary} />
                                <Text style={typography.footnote}>{device.batteryLevel}%</Text>
                            </>
                        )}
                    </View>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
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
    info: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        marginBottom: 2,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
});
