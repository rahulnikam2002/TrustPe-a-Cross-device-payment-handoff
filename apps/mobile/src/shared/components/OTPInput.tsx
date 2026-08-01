import React, { useRef } from 'react';
import { NativeSyntheticEvent, StyleSheet, Text, TextInput, TextInputKeyPressEventData, View } from 'react-native';
import { colors, radius, spacing } from '../../theme';

interface OTPInputProps {
    length?: number;
    value: string;
    onChange: (value: string) => void;
    error?: boolean;
}

export function OTPInput({ length = 6, value, onChange, error = false }: OTPInputProps) {
    const inputs = useRef<Array<TextInput | null>>([]);
    const digits = value.split('').concat(Array(length).fill('')).slice(0, length);

    const handleChangeDigit = (text: string, index: number) => {
        const clean = text.replace(/[^0-9]/g, '');

        if (clean.length > 1) {
            const newValue = clean.slice(0, length);
            onChange(newValue);
            const nextIndex = Math.min(newValue.length, length - 1);
            inputs.current[nextIndex]?.focus();
            return;
        }

        const next = digits.slice();
        next[index] = clean;
        onChange(next.join('').replace(/\s/g, ''));

        if (clean && index < length - 1) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: NativeSyntheticEvent<TextInputKeyPressEventData>, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !digits[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    return (
        <View style={styles.row}>
            {digits.map((digit, index) => (
                <TextInput
                    key={index}
                    ref={(ref) => {
                        inputs.current[index] = ref;
                    }}
                    value={digit}
                    onChangeText={(text) => handleChangeDigit(text, index)}
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    keyboardType="number-pad"
                    maxLength={length}
                    style={[styles.box, error && styles.boxError, digit ? styles.boxFilled : null]}
                    textAlign="center"
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: spacing.xs,
    },
    box: {
        flex: 1,
        height: 56,
        borderWidth: 1.5,
        borderColor: colors.border,
        borderRadius: radius.md,
        fontSize: 22,
        fontWeight: '700',
        color: colors.textPrimary,
        backgroundColor: colors.card,

    },
    boxFilled: {
        borderColor: colors.primary,
    },
    boxError: {
        borderColor: colors.danger,
    },
});
