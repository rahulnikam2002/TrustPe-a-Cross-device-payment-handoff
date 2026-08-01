import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../../theme';

interface SearchBarProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    onClear?: () => void;
}

export function SearchBar({ value, onChangeText, placeholder = 'Search', onClear }: SearchBarProps) {
    return (
        <View style={styles.container}>
            <Ionicons name="search" size={18} color={colors.textTertiary} style={styles.icon} />
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor={colors.textTertiary}
                style={[typography.body, styles.input]}
            />
            {value.length > 0 && (
                <Pressable
                    onPress={() => {
                        onChangeText('');
                        onClear?.();
                    }}
                    hitSlop={8}
                >
                    <Ionicons name="close-circle" size={18} color={colors.textTertiary} />
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.neutralLight,
        borderRadius: radius.md,
        paddingHorizontal: spacing.sm,
        height: 44,
    },
    icon: {
        marginRight: spacing.xs,
    },
    input: {
        flex: 1,
        padding: 0,
    },
});
