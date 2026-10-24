import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, typography } from "../../theme";
import { pressableClickWithVibration } from "../utils/clicks";

interface ScreenHeaderProps {
  onBackPress: () => void;
  pageTitle: string;
  onRightIconPress?: () => void;
  needIconToRight?: boolean;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  shortDescription?: string;
}

export const ScreenHeader = ({
  onBackPress,
  onRightIconPress,
  pageTitle,
  needIconToRight = false,
  rightIcon,
  shortDescription,
}: ScreenHeaderProps) => {
  const insets = useSafeAreaInsets();

  const handleBackPress = () => {
    pressableClickWithVibration(onBackPress);
  };

  const handleRightIconPress = () => {
    if (!onRightIconPress) return;

    pressableClickWithVibration(onRightIconPress);
  };

  return (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <TouchableOpacity style={styles.iconContainer} onPress={handleBackPress} activeOpacity={0.7}>
        <Ionicons name="chevron-back" size={25} />
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text style={typography.headline}>{pageTitle}</Text>
        {shortDescription && <Text style={typography.caption}>{shortDescription}</Text>}
      </View>

      {needIconToRight && rightIcon ? (
        <TouchableOpacity style={styles.iconContainer} onPress={handleRightIconPress} activeOpacity={0.7}>
          <Ionicons name={rightIcon} size={25} />
        </TouchableOpacity>
      ) : (
        <View style={styles.iconContainer} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  iconContainer: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },

  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
});
