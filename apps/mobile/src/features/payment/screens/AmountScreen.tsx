import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

import { colors, radius, spacing, typography } from '../../../theme';
import { Button, Card, DismissKeyboardView, Input } from '../../../shared/components';
import { toast } from '../../../shared/store/toastStore';
import { useDeviceStore } from '../../../shared/store/deviceStore';
import { useSendPaymentRequest } from '../hooks/usePayment';
import { getErrorMessage } from '../../../shared/services/api/client';
import { RootStackParamList } from '../../../navigation/types';

type Nav = NativeStackNavigationProp<RootStackParamList, 'Amount'>;
type AmountRoute = RouteProp<RootStackParamList, 'Amount'>;

export function AmountScreen() {
    const navigation = useNavigation<Nav>();
    const route = useRoute<AmountRoute>();
    const { upiData } = route.params;
    const deviceId = useDeviceStore((state) => state.deviceId);

    const [amount, setAmount] = useState(upiData.amount);
    const { mutateAsync, isPending } = useSendPaymentRequest();

    const handleSend = async () => {
        const parsed = parseFloat(amount);
        if (!amount || isNaN(parsed) || parsed <= 0) {
            toast.warning('Please enter a valid amount.');
            return;
        }

        try {
            await mutateAsync({
                merchantName: upiData.merchantName || upiData.upiId,
                upiId: upiData.upiId,
                amount: parsed,
                note: upiData.note,
                deviceId: deviceId ?? undefined,
            });
            toast.success('Payment request sent to your paired device.');
            navigation.popToTop();
        } catch (error) {
            toast.error(getErrorMessage(error, 'Failed to send payment request. Check your connection.'));
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['bottom']}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <DismissKeyboardView>
                    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
                        <Text style={typography.title2}>Payment Details</Text>
                        <Text style={[typography.body, styles.subtitle]}>Review the merchant and confirm the amount.</Text>

                        <Card style={styles.merchantCard}>
                            <View style={styles.merchantRow}>
                                <View style={styles.merchantIcon}>
                                    <Ionicons name="storefront-outline" size={20} color={colors.primary} />
                                </View>
                                <View style={styles.merchantInfo}>
                                    <Text style={typography.headline}>{upiData.merchantName || upiData.upiId}</Text>
                                    <Text style={typography.footnote}>{upiData.upiId}</Text>
                                </View>
                            </View>
                            {upiData.note ? (
                                <View style={styles.noteRow}>
                                    <Text style={typography.caption}>NOTE</Text>
                                    <Text style={typography.body}>{upiData.note}</Text>
                                </View>
                            ) : null}
                        </Card>

                        <Input
                            label="Amount (₹)"
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="decimal-pad"
                            placeholder="0.00"
                            icon="cash-outline"
                            style={styles.amountInput}
                        />

                        <Button title="Send to Paired Device" onPress={handleSend} loading={isPending} />
                        <Button
                            title="Cancel"
                            variant="ghost"
                            onPress={() => navigation.goBack()}
                            style={styles.cancelButton}
                        />
                    </ScrollView>
                </DismissKeyboardView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    flex: {
        flex: 1,
    },
    content: {
        padding: spacing.lg,
    },
    subtitle: {
        color: colors.textSecondary,
        marginTop: spacing.xxs,
        marginBottom: spacing.lg,
    },
    merchantCard: {
        marginBottom: spacing.lg,
    },
    merchantRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    merchantIcon: {
        width: 44,
        height: 44,
        borderRadius: radius.md,
        backgroundColor: colors.primaryLight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    merchantInfo: {
        flex: 1,
    },
    noteRow: {
        marginTop: spacing.sm,
        paddingTop: spacing.sm,
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.border,
        gap: 2,
    },
    amountInput: {
        fontSize: 22,
        fontWeight: '700',
    },
    cancelButton: {
        marginTop: spacing.xs,
    },
});
