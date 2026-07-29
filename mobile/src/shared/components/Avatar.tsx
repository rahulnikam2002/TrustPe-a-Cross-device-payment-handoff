import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius } from '../../theme';

interface AvatarProps {
    name?: string;
    size?: number;
    icon?: keyof typeof Ionicons.glyphMap;
    backgroundColor?: string;
    color?: string;
}

const getInitials = (name?: string): string => {
    if (!name) return '';
    const parts = name.trim().split(/\s+/);
    const initials = parts.slice(0, 2).map((p) => p[0]?.toUpperCase() ?? '');
    return initials.join('');
};

export function Avatar({
    name,
    size = 44,
    icon,
    backgroundColor = colors.primaryLight,
    color = colors.primary,
}: AvatarProps) {
    return (
        <View
            style={[
                styles.base,
                { width: size, height: size, borderRadius: size / 2, backgroundColor },
            ]}
        >
            {icon ? (
                <Ionicons name={icon} size={size * 0.5} color={color} />
            ) : (
                <Text style={[styles.initials, { color, fontSize: size * 0.38 }]}>{getInitials(name)}</Text>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    initials: {
        fontWeight: '700',
    },
});
