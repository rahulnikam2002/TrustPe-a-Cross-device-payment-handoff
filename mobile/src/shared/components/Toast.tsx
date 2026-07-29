import React, { useEffect } from 'react';
import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, shadows, spacing, typography } from '../../theme';
import { ToastVariant, useToastStore } from '../store/toastStore';

const VARIANT_CONFIG: Record<ToastVariant, { icon: keyof typeof Ionicons.glyphMap; color: string }> = {
    success: { icon: 'checkmark-circle', color: colors.success },
    error: { icon: 'close-circle', color: colors.danger },
    info: { icon: 'information-circle', color: colors.primary },
    warning: { icon: 'warning', color: colors.warning },
};

const AUTO_DISMISS_MS = 3000;

export function ToastHost() {
    const toast = useToastStore((state) => state.toast);
    const hide = useToastStore((state) => state.hide);
    const translateY = useSharedValue(-80);

    useEffect(() => {
        if (toast) {
            translateY.value = withTiming(0, { duration: 250 });
            const timer = setTimeout(() => {
                translateY.value = withTiming(-80, { duration: 200 });
                setTimeout(hide, 200);
            }, AUTO_DISMISS_MS);
            return () => clearTimeout(timer);
        }
        return undefined;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [toast?.id]);

    const animatedStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));

    if (!toast) return null;

    const config = VARIANT_CONFIG[toast.variant];

    return (
        <SafeAreaView style={styles.safeArea} pointerEvents="none">
            <Animated.View style={[styles.toast, shadows.md, animatedStyle]}>
                <Ionicons name={config.icon} size={20} color={config.color} />
                <Text style={[typography.bodyMedium, styles.message]} numberOfLines={2}>
                    {toast.message}
                </Text>
            </Animated.View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        alignItems: 'center',
        zIndex: 999,
    },
    toast: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.card,
        borderRadius: radius.md,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        marginTop: spacing.xs,
        maxWidth: '92%',
        gap: spacing.xs,
    },
    message: {
        flexShrink: 1,
    },
});
