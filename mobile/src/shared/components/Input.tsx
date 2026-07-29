import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../../theme';

interface InputProps extends TextInputProps {
    label?: string;
    error?: string;
    icon?: keyof typeof Ionicons.glyphMap;
}

export function Input({ label, error, icon, style, onFocus, onBlur, ...rest }: InputProps) {
    const [focused, setFocused] = useState(false);

    return (
        <View style={styles.wrapper}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <View
                style={[
                    styles.container,
                    focused && styles.containerFocused,
                    error && styles.containerError,
                ]}
            >
                {icon && <Ionicons name={icon} size={18} color={colors.textTertiary} style={styles.icon} />}
                <TextInput
                    placeholderTextColor={colors.textTertiary}
                    style={[typography.body, styles.input, style]}
                    onFocus={(e) => {
                        setFocused(true);
                        onFocus?.(e);
                    }}
                    onBlur={(e) => {
                        setFocused(false);
                        onBlur?.(e);
                    }}
                    {...rest}
                />
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}
        </View>
    );
}

const styles = StyleSheet.create({
    wrapper: {
        marginBottom: spacing.md,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: colors.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.4,
        marginBottom: spacing.xs,
    },
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: radius.md,
        paddingHorizontal: spacing.sm,
        backgroundColor: colors.card,
        height: 52,
    },
    containerFocused: {
        borderColor: colors.primary,
    },
    containerError: {
        borderColor: colors.danger,
    },
    icon: {
        marginRight: spacing.xs,
    },
    input: {
        flex: 1,
        padding: 0,
    },
    error: {
        fontSize: 12,
        color: colors.danger,
        marginTop: spacing.xxs,
    },
});
