import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../../../theme';

export function SplashScreen() {
    const opacity = useSharedValue(0);
    const scale = useSharedValue(0.9);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 400 });
        scale.value = withTiming(1, { duration: 400 });
    }, [opacity, scale]);

    const style = useAnimatedStyle(() => ({
        opacity: opacity.value,
        transform: [{ scale: scale.value }],
    }));

    return (
        <View style={styles.container}>
            <Animated.View style={[styles.logo, style]}>
                <Ionicons name="shield-checkmark" size={40} color={colors.white} />
            </Animated.View>
            <Animated.Text style={[typography.title1, styles.title, style]}>RemotePay</Animated.Text>
            <Animated.Text style={[typography.subhead, style]}>Secure remote payments</Animated.Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 88,
        height: 88,
        borderRadius: 24,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.lg,
    },
    title: {
        marginBottom: spacing.xxs,
    },
});
