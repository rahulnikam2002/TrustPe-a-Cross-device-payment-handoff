import { StyleSheet, Text, View } from "react-native";
import { PaymentStatus, UpiPaymentData } from "../../types";
import { Card } from "./Card";
import { colors, typography } from "../../theme";
import { Ionicons } from '@expo/vector-icons';
import { DateDisplay } from "./DateDisplay";
import { Spacer } from "./Spacer";
import { formatCurrency } from "../utils/formatters";
import { Chip } from "./Chip";


interface LivePaymentActivityProps extends UpiPaymentData {
    paymentStatus: PaymentStatus
    paymentTime?: string
    onPress?: () => void
}

export const LivePaymentActivity = (props: LivePaymentActivityProps) => {
    return (
        <Card onPress={props.onPress} style={styles.card}>
            <View style={styles.merchantInfoContainer}>
                <View style={styles.iconContainer}>
                    <Ionicons name="storefront-outline" size={20} color={colors.warning} />
                </View>
                <View>
                    <Text style={styles.merchantName}>{props.merchantName}</Text>
                    <Text style={styles.upiId}>UPI ID: {props.upiId}</Text>
                    <Spacer size={5} />
                    <DateDisplay date={props.paymentTime ?? ""} />
                </View>
            </View>
            <View style={styles.merchantCtaContainer}>
                <View>
                    <Text style={styles.amount}>{formatCurrency(props.amount)}</Text>
                    <Text>
                        <Chip label={props.paymentStatus} variant="warning" />
                    </Text>
                </View>
                <View>
                    <Ionicons name="chevron-forward-outline" size={20} color={colors.textSecondary} />
                </View>
            </View>
        </Card>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    merchantName: {
        ...typography.bodySmall,
        fontWeight: '600',
        color: colors.textPrimary,
    },
    upiId: {
        ...typography.caption,
    },
    iconContainer: {
        backgroundColor: colors.warningLight,
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'center',

    },
    merchantInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    merchantCtaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    amount: {
        ...typography.subhead,
        fontWeight: '600',
        color: colors.textPrimary,
    }
});
