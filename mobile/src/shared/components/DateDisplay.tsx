import { StyleSheet, Text, View } from "react-native";
import { colors, typography } from "../../theme";
import { Ionicons } from '@expo/vector-icons';
import { formatDate } from "../utils/formatters";


interface DateDisplayProps {
    clockIcon?: boolean;
    date: string;
    showTime?: boolean;
}

export const DateDisplay = (props: DateDisplayProps) => {
    return <View style={styles.dateText}
    >
        <Ionicons name="time-outline" size={13} color={colors.textSecondary} />
        <Text style={typography.caption}>{formatDate(props.date, props.showTime ?? false)}</Text>
    </View>;
}

const styles = StyleSheet.create({
    dateText: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4
    },
});