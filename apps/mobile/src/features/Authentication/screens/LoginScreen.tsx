import React from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import { colors, spacing, typography } from "../../../theme";
import { Button, Card } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/types";
import { useNavigation } from "@react-navigation/native";

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const LoginScreen = () => {
  const navigation = useNavigation<Nav>();
  const insets = useSafeAreaInsets();

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      {/* Top Banner - 40% */}
      <View
        style={[
          styles.upperContainerBanner,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        {/* Banner Content */}
      </View>

      {/* Bottom Section - 60% */}
      <View style={styles.lowerAuthArea}>
        <ScrollView
          contentContainerStyle={styles.authAreaMain}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.title}>Welcome back 👋</Text>

          <Text style={styles.pageDesc}>Login to continue to your account.</Text>

          <Spacer size={20} />

          <Card style={styles.secureContainer} elevation={"sm"}>
            <View style={styles.iconContainer}>
              <Ionicons name="shield-checkmark-sharp" size={22} color={colors.banking} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.secureText}>Secure. Private. Encrypted.</Text>

              <Text style={styles.secureTextDesc}>
                Your payments and data are protected with end-to-end encryption.
              </Text>
            </View>
          </Card>
          <Spacer size={20} />

          <Button
            title="Continue with Google"
            onPress={() => navigation.navigate("Main")}
            fullWidth
            size="md"
            variant="primary"
            icon="logo-google"
            iconPosition="extreme-left"
          />

          <Spacer size={8} />

          <View style={styles.anotherLoginContainerHelper}>
            <View style={styles.horizontalLine}></View>
            <View>
              <Text style={{ ...typography.caption }}>or continue with</Text>
            </View>
            <View style={styles.horizontalLine}></View>
          </View>

          {/* Login Form Goes Here */}

          <View style={styles.btnGrp}>
            <Button
              title="Continue with Email"
              onPress={() => {}}
              size="md"
              variant="secondary"
              icon="mail-outline"
              iconPosition="extreme-left"
              style={{ backgroundColor: colors.background }}
            />
          </View>

          <Spacer size={10} />

          <View>
            <Text style={{ ...typography.caption, textAlign: "center" }}>By continuing, you agree to our</Text>
            <Text style={{ ...typography.caption, textAlign: "center" }}>Terms of Service and Privacy Policy</Text>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },

  upperContainerBanner: {
    flex: 3.5,
    // backgroundColor: colors.primary,
  },

  lowerAuthArea: {
    flex: 6.5,
    backgroundColor: colors.card,
    borderTopLeftRadius: spacing.xxl,
    borderTopRightRadius: spacing.xxl,
  },

  authAreaMain: {
    padding: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },

  title: {
    ...typography.title2,
  },

  pageDesc: {
    ...typography.bodySmall,
    fontWeight: "600",
  },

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
  anotherLoginContainerHelper: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.sm,
    marginVertical: spacing.md,
  },
  horizontalLine: {
    height: 1,
    backgroundColor: colors.border,
    flex: 1,
  },
  btnGrp: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing.xxs,
  },
});
