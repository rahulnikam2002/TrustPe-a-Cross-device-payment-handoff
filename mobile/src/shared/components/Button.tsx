import React from 'react';
import {
    ActivityIndicator,
    GestureResponderEvent,
    Pressable,
    StyleSheet,
    Text,
    View,
    ViewStyle,
} from 'react-native';
import Animated, {
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing, typography } from '../../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
    title: string;
    onPress: (event: GestureResponderEvent) => void;
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
    disabled?: boolean;
    fullWidth?: boolean;
    icon?: keyof typeof Ionicons.glyphMap;
    /** where the icon sits relative to the text */
    iconPosition?: 'left' | 'right';
    /** whether the icon is inline next to the text or pinned to the button edge */
    iconPlacement?: 'inline' | 'edge';
    /** override icon size */
    iconSize?: number;
    style?: ViewStyle;
    testID?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
    title,
    onPress,
    variant = 'primary',
    size = 'lg',
    loading = false,
    disabled = false,
    fullWidth = false,
    icon,
    iconPosition = 'left',
    iconPlacement = 'inline',
    iconSize,
    style,
    testID,
}: ButtonProps) {
    const scale = useSharedValue(1);
    const isDisabled = disabled || loading;

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withTiming(0.97, { duration: 100 });
    };

    const handlePressOut = () => {
        scale.value = withTiming(1, { duration: 150 });
    };

    const variantStyle = variantStyles[variant];
    const textColor = variantTextColor[variant];
    const hasIcon = Boolean(icon);
    const basePadding = size === 'lg' ? spacing.lg : size === 'md' ? spacing.md : spacing.sm;
    const effectiveIconSize = iconSize ?? (size === 'lg' ? 18 : size === 'md' ? 16 : 14);
    const textStyle = size === 'lg' ? typography.headline : size === 'md' ? typography.bodyMedium : typography.subhead;

    return (
        <AnimatedPressable
            testID={testID}
            onPress={onPress}
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            disabled={isDisabled}
            style={[
                styles.base,
                size === 'lg' ? styles.lg : size === 'md' ? styles.md : styles.sm,
                variantStyle,
                fullWidth && styles.fullWidth,
                isDisabled && styles.disabled,
                animatedStyle,
                // when icon is pinned to edge, add extra padding so centered text doesn't overlap the icon
                hasIcon && iconPlacement === 'edge' && iconPosition === 'left' ? { paddingLeft: basePadding + effectiveIconSize + spacing.xs } : null,
                hasIcon && iconPlacement === 'edge' && iconPosition === 'right' ? { paddingRight: basePadding + effectiveIconSize + spacing.xs } : null,
                style,
            ]}
        >
            {loading ? (
                <ActivityIndicator color={textColor} />
            ) : (
                <View style={[styles.content, iconPlacement === 'edge' && styles.edgeContent]}>
                    {/* edge-left icon */}
                    {icon && iconPlacement === 'edge' && iconPosition === 'left' && (
                        <Ionicons
                            name={icon}
                            size={effectiveIconSize}
                            color={textColor}
                            style={[
                                styles.edgeIcon,
                                { left: basePadding - effectiveIconSize / 2, marginTop: -effectiveIconSize / 2 },
                            ]}
                        />
                    )}

                    {/* inline-left icon */}
                    {icon && iconPlacement === 'inline' && iconPosition === 'left' && (
                        <Ionicons name={icon} size={effectiveIconSize} color={textColor} style={styles.icon} />
                    )}

                    <Text style={[textStyle, { color: textColor }]}>{title}</Text>

                    {/* inline-right icon */}
                    {icon && iconPlacement === 'inline' && iconPosition === 'right' && (
                        <Ionicons
                            name={icon}
                            size={effectiveIconSize}
                            color={textColor}
                            style={[styles.icon, { marginRight: 0, marginLeft: spacing.xs }]}
                        />
                    )}

                    {/* edge-right icon */}
                    {icon && iconPlacement === 'edge' && iconPosition === 'right' && (
                        <Ionicons
                            name={icon}
                            size={effectiveIconSize}
                            color={textColor}
                            style={[
                                styles.edgeIcon,
                                { right: basePadding - effectiveIconSize / 2, marginTop: -effectiveIconSize / 2 },
                            ]}
                        />
                    )}
                </View>
            )}
        </AnimatedPressable>
    );
}

const variantStyles: Record<ButtonVariant, ViewStyle> = {
    primary: { backgroundColor: colors.primary },
    secondary: { backgroundColor: colors.neutralLight },
    danger: { backgroundColor: colors.dangerLight },
    ghost: { backgroundColor: 'transparent' },
};

const variantTextColor: Record<ButtonVariant, string> = {
    primary: colors.white,
    secondary: colors.textPrimary,
    danger: colors.danger,
    ghost: colors.primary,
};

const styles = StyleSheet.create({
    base: {
        borderRadius: radius.md,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
    },
    lg: {
        height: 52,
        paddingHorizontal: spacing.lg,
    },
    md: {
        height: 44,
        paddingHorizontal: spacing.md,
    },
    sm: {
        height: 36,
        paddingHorizontal: spacing.sm,
    },
    fullWidth: {
        width: '100%',
    },
    disabled: {
        opacity: 0.5,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: '100%',
    },
    edgeContent: {
        position: 'relative',
        justifyContent: 'center',
        height: '100%',
    },
    icon: {
        marginRight: spacing.xs,
    },
    edgeIcon: {
        position: 'absolute',
        top: '50%',
    },
});
