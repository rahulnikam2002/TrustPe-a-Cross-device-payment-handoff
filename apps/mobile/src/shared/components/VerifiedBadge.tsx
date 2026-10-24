import { Ionicons } from "@expo/vector-icons";
import { colors, typography } from "../../theme";
import { Text, View } from "react-native";

export const VerifiedBadge = ({ isVerified, text }: { isVerified: boolean; text?: string }) => {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <Ionicons
        name={isVerified ? "shield-checkmark" : "close-circle"}
        size={16}
        color={isVerified ? colors.success : colors.danger}
      />
      <Text style={{ ...typography.caption, color: isVerified ? colors.success : colors.danger, marginLeft: 4 }}>
        {text || (isVerified ? "Verified" : "Not Verified")}
      </Text>
    </View>
  );
};
