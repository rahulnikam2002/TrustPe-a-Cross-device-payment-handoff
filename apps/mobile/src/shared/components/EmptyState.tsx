import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../theme';
import { Button } from './Button';

interface EmptyStateProps {
    icon: keyof typeof Ionicons.glyphMap;
    title: string;
    description?: string;
    actionLabel?: string;
    onAction?: () => void;
    style?: ViewStyle;
}

export function EmptyState({ icon, title, description, actionLabel, onAction, style }: EmptyStateProps) {
    return (
        <View style={[styles.container, style]}>
            <View style={styles.iconWrap}>
                <Ionicons name={icon} size={40} color={colors.primary} />
            </View>
            <Text style={[typography.title3, styles.title]}>{title}</Text>
            {description ? <Text style={[typography.body, styles.description]}>{description}</Text> : null}
            {actionLabel && onAction ? (
                <Button title={actionLabel} onPress={onAction} fullWidth={false} style={styles.action} />
            ) : null}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.xl,
        paddingVertical: spacing.xxxl,
    },
    iconWrap: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.lg,
    },
    title: {
        textAlign: 'center',
        marginBottom: spacing.xs,
    },
    description: {
        textAlign: 'center',
        color: colors.textSecondary,
        marginBottom: spacing.lg,
    },
    action: {
        minWidth: 200,
        marginTop: spacing.xs,
    },
});
