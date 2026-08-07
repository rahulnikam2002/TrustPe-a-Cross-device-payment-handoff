import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, spacing, typography } from "../../../theme";
import { Spacer } from "../../../shared/components/Spacer";
import { Ionicons } from "@expo/vector-icons";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useNavigation } from "@react-navigation/native";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";

interface DeviceHeaderProps {
  title: string;
  description: string;
  Icon: React.ComponentType<any>;
  IconWidth?: number;
  IconHeight?: number;
  needBackButton?: boolean;
}

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const DeviceHeader = ({
  title,
  description,
  Icon,
  IconWidth = 220,
  IconHeight = 270,
  needBackButton = false,
}: DeviceHeaderProps) => {
  const navigation = useNavigation<Nav>();

  const handleGoBack = () => {
    pressableClickWithVibration(() => navigation.goBack());
  };

  return (
    <View style={styles.containerWrapper}>
      <View style={styles.upperContainerText}>
        <View>
          {needBackButton ? (
            <TouchableOpacity onPress={() => handleGoBack()}>
              <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
            </TouchableOpacity>
          ) : (
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>Trust</Text>
              <Text style={styles.logoPrimaryText}>Pe</Text>
            </View>
          )}
        </View>

        <Spacer size={25} />

        <View>
          <Text style={styles.pageTitle}>{title}</Text>

          <Spacer size={8} />

          <Text style={styles.pageDescription}>{description}</Text>
        </View>
      </View>

      <View style={styles.upperContainerImg}>
        <Icon width={IconWidth} height={IconHeight} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  containerWrapper: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    flexDirection: "row",
  },

  upperContainerText: {
    width: "50%",
  },

  upperContainerImg: {
    width: "50%",
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoText: {
    ...typography.headline,
    fontWeight: "700",
  },

  logoPrimaryText: {
    ...typography.headline,
    color: colors.primary,
    fontWeight: "700",
  },

  pageTitle: {
    ...typography.title3,
    fontWeight: "700",
  },

  pageDescription: {
    ...typography.caption,
  },
});
