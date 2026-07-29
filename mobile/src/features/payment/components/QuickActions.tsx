import { StyleSheet, Text, View } from "react-native"
import { QuickAction, QuickActionVatiant } from "../../../shared/config/quickActions.config"
import { Card } from "../../../shared/components"
import { Ionicons } from '@expo/vector-icons';
import { colors, typography } from "../../../theme";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useNavigation } from "@react-navigation/native";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";


const backgroundColors: Record<QuickActionVatiant, string> = {
    "blue": colors.primaryLight,
    "green": colors.successLight,
    "orange": colors.warningLight,
    "purple": colors.purpleLight
}

const iconColors: Record<QuickActionVatiant, string> = {
    "blue": colors.primary,
    "green": colors.success,
    "orange": colors.warning,
    "purple": colors.purple
}

type Nav = NativeStackNavigationProp<RootStackParamList>;


export const QuickActionCard = (props: QuickAction) => {
    const navigation = useNavigation<Nav>();

    return (
        <Card style={styles.card} onPress={() => pressableClickWithVibration(() => navigation.navigate(props.redirectScreenName as any))}>
            <View style={styles.cardContent}>
                <View style={[styles.iconContainer, { backgroundColor: backgroundColors[props.variant] }]}>
                    <Ionicons name={props.icon} size={20} color={iconColors[props.variant]} />
                </View>
                <View>
                    <Text style={styles.title}>{props.title}</Text>
                    <Text numberOfLines={2} style={styles.description}>{props.description}</Text>
                </View>
            </View>
            <View style={{ width: "10%", alignItems: "flex-end", justifyContent: "center" }}>
                <Ionicons name="chevron-forward" size={12} color={colors.textSecondary} />
            </View>
        </Card >
    )
}

export const QuickActions = ({ data }: { data: QuickAction[] }) => {
    return (
        <View style={styles.cardGrid}>
            {
                data.map((action) => (
                    <QuickActionCard key={action.id} {...action} />
                ))
            }
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        marginBottom: 5,
        width: '49%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 5,

    },
    cardGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: "2%"
    },
    title: {
        ...typography.caption,
        fontWeight: "600",
        color: colors.textPrimary
    },
    description: {
        flexShrink: 1,
        ...typography.captionSmall,
    },
    cardContent: {
        width: '90%',
        flexDirection: 'row',
        gap: 10,
        alignItems: 'center',
        // backgroundColor: colors.black,

    },
    iconContainer: {
        width: 30,
        height: 30,
        borderRadius: 5,
        backgroundColor: colors.primaryLight,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    }
})