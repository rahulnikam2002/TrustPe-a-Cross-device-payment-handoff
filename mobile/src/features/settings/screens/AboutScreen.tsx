import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../../../theme';

const LINKS: Array<{ label: string; icon: keyof typeof Ionicons.glyphMap; url: string }> = [
    { label: 'Privacy Policy', icon: 'shield-checkmark-outline', url: 'https://example.com/privacy' },
    { label: 'Terms of Service', icon: 'document-text-outline', url: 'https://example.com/terms' },
];

export function AboutScreen() {
    const version = Constants.expoConfig?.version ?? '1.0.0';

    return (
        <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.logoWrap}>
                    <Ionicons name="shield-checkmark" size={36} color={colors.white} />
                </View>
                <Text style={[typography.title2, styles.appName]}>RemotePay</Text>
                <Text style={typography.footnote}>Version {version}</Text>

                <Text style={[typography.body, styles.description]}>
                    RemotePay lets you scan a merchant UPI QR code on one device and approve the payment
                    remotely from a trusted paired device — completing the transaction in your UPI app.
                </Text>

                <View style={styles.linksCard}>
                    {LINKS.map((link, index) => (
                        <View
                            key={link.label}
                            style={[styles.linkRow, index === LINKS.length - 1 && styles.linkRowLast]}
                            onTouchEnd={() => Linking.openURL(link.url)}
                        >
                            <Ionicons name={link.icon} size={18} color={colors.primary} />
                            <Text style={[typography.bodyMedium, styles.linkLabel]}>{link.label}</Text>
                            <Ionicons name="open-outline" size={16} color={colors.textTertiary} />
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: spacing.lg,
        alignItems: 'center',
    },
    logoWrap: {
        width: 72,
        height: 72,
        borderRadius: 20,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: spacing.lg,
        marginBottom: spacing.md,
    },
    appName: {
        marginBottom: spacing.xxs,
    },
    description: {
        textAlign: 'center',
        color: colors.textSecondary,
        marginTop: spacing.lg,
        marginBottom: spacing.xl,
    },
    linksCard: {
        width: '100%',
        backgroundColor: colors.card,
        borderRadius: radius.lg,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: colors.border,
        paddingHorizontal: spacing.md,
    },
    linkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        paddingVertical: spacing.md,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: colors.border,
    },
    linkRowLast: {
        borderBottomWidth: 0,
    },
    linkLabel: {
        flex: 1,
    },
});
