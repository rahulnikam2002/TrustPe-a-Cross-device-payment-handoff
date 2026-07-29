import React, { useEffect } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { colors, radius, spacing, typography } from '../../theme';

interface BottomSheetProps {
    visible: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

export function BottomSheet({ visible, onClose, title, children }: BottomSheetProps) {
    const translateY = useSharedValue(400);
    const backdropOpacity = useSharedValue(0);
    const [mounted, setMounted] = React.useState(visible);

    useEffect(() => {
        if (visible) {
            setMounted(true);
            translateY.value = withTiming(0, { duration: 260 });
            backdropOpacity.value = withTiming(1, { duration: 220 });
        } else if (mounted) {
            backdropOpacity.value = withTiming(0, { duration: 200 });
            translateY.value = withTiming(400, { duration: 240 }, (finished) => {
                if (finished) {
                    runOnJS(setMounted)(false);
                }
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [visible]);

    const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));
    const backdropStyle = useAnimatedStyle(() => ({ opacity: backdropOpacity.value }));

    if (!mounted) return null;

    return (
        <Modal transparent visible={mounted} animationType="none" onRequestClose={onClose}>
            <Animated.View style={[styles.backdrop, backdropStyle]}>
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
            </Animated.View>
            <Animated.View style={[styles.sheet, sheetStyle]}>
                <View style={styles.handle} />
                {title ? <Text style={[typography.title3, styles.title]}>{title}</Text> : null}
                {children}
            </Animated.View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    backdrop: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: colors.overlay,
    },
    sheet: {
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: colors.card,
        borderTopLeftRadius: radius.xl,
        borderTopRightRadius: radius.xl,
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.sm,
        paddingBottom: spacing.xxl,
    },
    handle: {
        width: 40,
        height: 4,
        borderRadius: radius.full,
        backgroundColor: colors.border,
        alignSelf: 'center',
        marginBottom: spacing.md,
    },
    title: {
        marginBottom: spacing.md,
    },
});
