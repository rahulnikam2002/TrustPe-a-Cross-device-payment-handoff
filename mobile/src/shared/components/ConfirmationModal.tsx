import React from 'react';
import { Keyboard, Modal, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../../theme';
import { Button } from './Button';

interface ConfirmationModalProps {
    visible: boolean;
    title: string;
    message?: string;
    confirmLabel?: string;
    cancelLabel?: string;
    variant?: 'default' | 'danger';
    loading?: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    children?: React.ReactNode;
}

export function ConfirmationModal({
    visible,
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    variant = 'default',
    loading = false,
    onConfirm,
    onCancel,
    children,
}: ConfirmationModalProps) {
    if (!visible) return null;

    const isDanger = variant === 'danger';

    return (
        <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
            <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
            <View style={styles.backdrop}>
                <View style={styles.card}>
                    <View style={[styles.iconWrap, { backgroundColor: isDanger ? colors.dangerLight : colors.primaryLight }]}>
                        <Ionicons
                            name={isDanger ? 'warning' : 'help-circle'}
                            size={28}
                            color={isDanger ? colors.danger : colors.primary}
                        />
                    </View>
                    <Text style={[typography.title3, styles.title]}>{title}</Text>
                    {message ? <Text style={[typography.body, styles.message]}>{message}</Text> : null}
                    {children ? <View style={styles.childrenWrap}>{children}</View> : null}

                    <View style={styles.actions}>
                        <Button title={cancelLabel} variant="secondary" onPress={onCancel} style={styles.actionButton} />
                        <Button
                            title={confirmLabel}
                            variant={isDanger ? 'danger' : 'primary'}
                            onPress={onConfirm}
                            loading={loading}
                            style={styles.actionButton}
                        />
                    </View>
                </View>
            </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: colors.overlay,
        alignItems: 'center',
        justifyContent: 'center',
        padding: spacing.xl,
    },
    card: {
        width: '100%',
        backgroundColor: colors.card,
        borderRadius: radius.xl,
        padding: spacing.xl,
        alignItems: 'center',
    },
    iconWrap: {
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
    },
    title: {
        textAlign: 'center',
        marginBottom: spacing.xxs,
    },
    message: {
        textAlign: 'center',
        color: colors.textSecondary,
        marginBottom: spacing.lg,
    },
    childrenWrap: {
        width: '100%',
        marginBottom: spacing.sm,
    },
    actions: {
        flexDirection: 'row',
        gap: spacing.sm,
        width: '100%',
    },
    actionButton: {
        flex: 1,
    },
});
