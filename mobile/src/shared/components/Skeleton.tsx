import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withRepeat,
    withSequence,
    withTiming,
} from 'react-native-reanimated';
import { colors, radius } from '../../theme';

interface SkeletonProps {
    width?: number | `${number}%`;
    height?: number;
    borderRadius?: number;
    style?: ViewStyle;
}

export function Skeleton({ width = '100%', height = 16, borderRadius = radius.sm, style }: SkeletonProps) {
    const opacity = useSharedValue(0.6);

    useEffect(() => {
        opacity.value = withRepeat(
            withSequence(withTiming(1, { duration: 700 }), withTiming(0.6, { duration: 700 })),
            -1,
            true
        );
    }, [opacity]);

    const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

    return (
        <Animated.View
            style={[
                styles.base,
                { width, height, borderRadius },
                animatedStyle,
                style,
            ]}
        />
    );
}

interface SkeletonRowProps {
    count?: number;
}

export function SkeletonListItem() {
    return (
        <View style={styles.row}>
            <Skeleton width={44} height={44} borderRadius={22} />
            <View style={styles.rowContent}>
                <Skeleton width="60%" height={14} />
                <View style={{ height: 8 }} />
                <Skeleton width="35%" height={12} />
            </View>
            <Skeleton width={60} height={24} borderRadius={radius.full} />
        </View>
    );
}

export function SkeletonList({ count = 5 }: SkeletonRowProps) {
    return (
        <View>
            {Array.from({ length: count }).map((_, i) => (
                <SkeletonListItem key={i} />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    base: {
        backgroundColor: colors.border,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        gap: 12,
    },
    rowContent: {
        flex: 1,
    },
});
