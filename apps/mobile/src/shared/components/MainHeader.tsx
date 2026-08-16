import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, typography } from "../../theme";
import { Ionicons } from "@expo/vector-icons";
import { pressableClickWithVibration } from "../utils/clicks";
import UserProfileImage from "../../../assets/mobile/user_avatar.png";

export const Header = () => {
  return (
    <View style={styles.headerContainer}>
      <View>
        <View style={styles.logoTextMain}>
          <Text style={{ ...typography.title1 }}>Trust</Text>
          <Text style={{ ...typography.title1, color: colors.primary }}>Pe</Text>
        </View>
        <View>
          <Text style={{ ...typography.caption }}>Trusted Device | Secure Payments</Text>
        </View>
      </View>
      <View style={styles.userActionsContainer}>
        <TouchableOpacity
          style={styles.touchableIconPress}
          onPress={() => pressableClickWithVibration(() => console.log("Notification pressed"))}
        >
          <Ionicons name="notifications-outline" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <TouchableOpacity onPress={() => pressableClickWithVibration(() => console.log("Profile pressed"))}>
          <Image source={UserProfileImage} style={{ width: 40, height: 40 }} resizeMode="cover" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  logoTextMain: {
    flexDirection: "row",
    alignItems: "center",
  },
  touchableIconPress: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: radius.full,
    alignSelf: "flex-start",
    backgroundColor: colors.card,
    ...typography.body,
  },
  userActionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
