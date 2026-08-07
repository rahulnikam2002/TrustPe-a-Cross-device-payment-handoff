import React, { useCallback, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { colors, spacing, typography } from "../../../theme";
import { Button, Card, BottomSheet, BottomSheetHandle, Input } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";
import { useAuthentication } from "../hooks/useLogin";
import { useSignupAuth } from "../hooks/useRegistration";
import { CallOut } from "../../../shared/components/Callout";
import MoneyTransferImg from "../../../../assets/mobile/Money_Transfer.svg";
// import { GoogleAuthService } from "../../../shared/services/google/google.service";

export const LoginScreen = () => {
  const Icon: React.ComponentType<any> = MoneyTransferImg;

  // API CALLS
  const { mutate, isPending } = useAuthentication();
  const { mutate: signUpUser, isPending: registrationLoading } = useSignupAuth();

  // STATES
  const insets = useSafeAreaInsets();
  const emailSheetRef = useRef<BottomSheetHandle>(null);
  const [currentTab, setCurrentTab] = React.useState<"login" | "register">("login");
  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleOpenEmailSheet = useCallback(() => {
    emailSheetRef.current?.present();
  }, []);

  const handleInputFocus = useCallback(() => {
    emailSheetRef.current?.snapToIndex(1);
  }, []);

  const handleInputBlur = useCallback(() => {
    emailSheetRef.current?.snapToIndex(0);
  }, []);

  const handleInputChange = (field: string, value: string) => {
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [field]: value,
    }));
  };

  const handleGoogleLogin = async () => {
    try {
      // const user = await GoogleAuthService.signIn();

      console.log("user");
    } catch (error) {
      console.error(error);
    }
  };

  const handleEmailAuth = () => {
    if (currentTab === "login") {
      mutate({
        email: userDetails.email,
        password: userDetails.password,
      });
    } else {
      signUpUser({
        userName: userDetails.username,
        email: userDetails.email,
        password: userDetails.password,
      });
    }
  };

  const toggleTab = () => {
    setCurrentTab((prevTab) => (prevTab === "login" ? "register" : "login"));
  };

  return (
    <View style={styles.container}>
      {/* Top Banner - 40% */}
      <View
        style={[
          styles.upperContainerBanner,
          {
            paddingTop: insets.top,
            width: "100%",
            height: "100%",
          },
        ]}
      >
        {/* Banner Content */}
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>Trust</Text>
          <Text style={styles.logoPrimaryText}>Pe</Text>
        </View>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center", position: "relative", top: 50 }}>
          <Icon width={400} height={360} viewBox="0 0 1000 1000" />
        </View>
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

          <CallOut
            iconName="shield-checkmark-sharp"
            title="Secure. Private. Encrypted."
            description="Your payments and data are protected with end-to-end encryption."
          />
          <Spacer size={20} />

          <Button
            title="Continue with Google"
            onPress={() => handleGoogleLogin()}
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
              onPress={() => {
                setCurrentTab("login");
                handleOpenEmailSheet();
              }}
              size="md"
              variant="secondary"
              icon="mail-outline"
              iconPosition="extreme-left"
              style={{ backgroundColor: colors.background }}
            />
          </View>

          <Spacer size={30} />

          <View>
            <Text style={{ ...typography.caption, textAlign: "center" }}>By continuing, you agree to our</Text>
            <View style={styles.textGrp}>
              <TouchableOpacity>
                <Text style={{ ...typography.caption, color: colors.primary }}>Terms of Service</Text>
              </TouchableOpacity>
              <Text style={{ ...typography.caption }}> and </Text>
              <TouchableOpacity>
                <Text style={{ ...typography.caption, color: colors.primary }}>Privacy Policy</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Spacer size={20} />
          <View style={styles.horizontalLine}></View>
          <Spacer size={20} />
          <TouchableOpacity
            onPress={() => {
              setCurrentTab("register");
              handleOpenEmailSheet();
            }}
          >
            <Text style={{ ...typography.caption, textAlign: "center", color: colors.primary }}>
              New to TrustPe? Create an account
            </Text>
          </TouchableOpacity>
        </ScrollView>

        <BottomSheet ref={emailSheetRef} snapPoints={["65%", "85%"]}>
          <Text style={styles.title}>Continue with Email</Text>
          <Text style={styles.pageDesc}>Login to continue with your TrustPe account.</Text>

          <Spacer size={20} />
          <CallOut
            iconName="lock-closed-sharp"
            title="Secure. Private. Encrypted."
            description="Your password and data are protected with strongest encryption."
          />

          <Spacer size={20} />

          {currentTab === "register" && (
            <Input
              placeholder="username"
              icon="person-outline"
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              onChangeText={(value) => handleInputChange("username", value)}
              value={userDetails.username}
            />
          )}
          <Spacer size={8} />

          <Input
            placeholder="rahul.nikam@trustpe.com"
            icon="mail-outline"
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            onChangeText={(value) => handleInputChange("email", value)}
            value={userDetails.email}
          />
          <Spacer size={8} />
          <Input
            placeholder="Password"
            secureTextEntry
            icon="mail-outline"
            onFocus={handleInputFocus}
            onBlur={handleInputBlur}
            onChangeText={(value) => handleInputChange("password", value)}
            value={userDetails.password}
          />

          <TouchableOpacity onPress={() => {}}>
            <Text style={{ ...typography.caption, textAlign: "right", marginTop: spacing.xs, color: colors.primary }}>
              Forgot Password?
            </Text>
          </TouchableOpacity>

          <Spacer size={20} />

          <Button
            title="Continue"
            onPress={() => handleEmailAuth()}
            fullWidth
            size="md"
            variant="primary"
            icon="arrow-forward"
            iconPosition="extreme-right"
            loading={isPending || registrationLoading}
          />

          <Spacer size={20} />
          <TouchableOpacity onPress={() => toggleTab()}>
            <Text style={{ ...typography.caption, textAlign: "center", marginTop: spacing.xs, color: colors.primary }}>
              {currentTab === "login" ? "Don't have an account? Register" : "Already have an account? Login"}
            </Text>
          </TouchableOpacity>
        </BottomSheet>
      </View>
    </View>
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

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    top: 30,
  },

  logoText: {
    ...typography.title2,
    fontWeight: "700",
  },

  logoPrimaryText: {
    ...typography.title2,
    color: colors.primary,
    fontWeight: "700",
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
  textGrp: { flexDirection: "row", justifyContent: "center", alignItems: "center" },
});
