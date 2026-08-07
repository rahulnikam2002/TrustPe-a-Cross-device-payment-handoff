import { StyleSheet, Text, View } from "react-native";
import { Card } from "./Card";
import { Ionicons } from "@expo/vector-icons";
import { colors, spacing, typography } from "../../theme";

interface CallOutProps {
  iconName?: keyof typeof Ionicons.glyphMap;
  title?: string;
  description?: string;
}

export const CallOut = ({ iconName, title, description }: CallOutProps) => {
  return (
    <Card style={styles.secureContainer} elevation={"none"}>
      <View style={styles.iconContainer}>
        <Ionicons name={iconName} size={22} color={colors.banking} />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.secureText}>{title}</Text>

        <Text style={styles.secureTextDesc}>{description}</Text>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  secureContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    padding: spacing.sm,
    backgroundColor: colors.primaryBg,
    borderRadius: spacing.sm,
  },

  secureText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: "600",
  },

  secureTextDesc: {
    ...typography.caption,
  },

  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 50,
    backgroundColor: colors.primaryBgLight,
    alignItems: "center",
    justifyContent: "center",
  },
});
