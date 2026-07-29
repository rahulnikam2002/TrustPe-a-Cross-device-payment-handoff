import React, { useEffect } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';
import { colors, radius, spacing, typography } from '../../theme';

interface LoadingOverlayProps {
    visible: boolean;
    message?: string;
}

function Spinner() {
    const rotation = useSharedValue(0);

    useEffect(() => {
        rotation.value = withRepeat(withTiming(360, { duration: 900 }), -1, false);
    }, [rotation]);

    const style = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    return <Animated.View style={[styles.spinner, style]} />;
}

export function LoadingOverlay({ visible, message = 'Loading…' }: LoadingOverlayProps) {
    if (!visible) return null;

    return (
        <Modal transparent visible={visible} animationType="fade">
            <View style={styles.backdrop}>
                <View style={styles.card}>
                    <Spinner />
                    <Text style={[typography.bodyMedium, styles.message]}>{message}</Text>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: colors.overlay,
        alignItems: 'center',
        justifyContent: 'center',
    },
    card: {
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        paddingVertical: spacing.xl,
        paddingHorizontal: spacing.xxl,
        alignItems: 'center',
        minWidth: 160,
    },
    spinner: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 3,
        borderColor: colors.primaryLight,
        borderTopColor: colors.primary,
        marginBottom: spacing.sm,
    },
    message: {
        color: colors.textSecondary,
    },
});
