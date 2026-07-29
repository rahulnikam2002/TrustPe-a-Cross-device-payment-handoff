import { StyleSheet, Text, View } from "react-native";
import { colors, typography } from "../../theme";

interface ChipProps {
    label: string;
    variant: 'success' | 'warning' | 'error';
    textColor?: string;
}

const textColorMap: Record<ChipProps['variant'], string> = {
    success: colors.success,
    warning: colors.warning,
    error: colors.danger,
};

export const Chip = ({ label, variant }: ChipProps) => {
    return (
        <View style={[styles.chip, styles[variant]]}>
            <Text style={[typography.caption, { color: textColorMap[variant] }]}>{label}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    chip: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 10,
        alignSelf: 'flex-start',
    },
    success: {
        backgroundColor: colors.successLight,
    },
    warning: {
        backgroundColor: colors.warningLight,
    },
    error: {
        backgroundColor: colors.dangerLight,
    },
});