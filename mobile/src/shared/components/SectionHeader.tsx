import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../theme';
import { Ionicons } from '@expo/vector-icons';


interface SectionHeaderProps {
    title: string;
    actionLabel?: string;
    onActionPress?: () => void;
}

export function SectionHeader({ title, actionLabel, onActionPress }: SectionHeaderProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.containerTitle}>{title}</Text>
            {actionLabel && onActionPress ? (
                <Pressable onPress={onActionPress} hitSlop={8} style={styles.actionContainer}>
                    <Text style={[typography.caption, { color: colors.primary }]}>{actionLabel}</Text>
                    <Ionicons name='chevron-forward' size={12} color={colors.primary} />
                </Pressable>
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: spacing.xs,
    },
    containerTitle: {
        ...typography.bodySmall,
        color: colors.textPrimary,
        fontWeight: '600',
    },
    actionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xxs,
    }
});
