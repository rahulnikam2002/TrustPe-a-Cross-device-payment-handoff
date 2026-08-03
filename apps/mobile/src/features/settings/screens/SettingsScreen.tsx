import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import { colors, radius, spacing, typography } from "../../../theme";
import { Avatar, Card, ConfirmationModal } from "../../../shared/components";
import { useDeviceStore } from "../../../shared/store/deviceStore";
import { toast } from "../../../shared/store/toastStore";
import { DeviceType } from "../../../types";
import { RootStackParamList } from "../../../navigation/types";
import { useLogout } from "../../Authentication/hooks/useLogout";

type Nav = NativeStackNavigationProp<RootStackParamList>;

interface SettingRow {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  danger?: boolean;
}

export function SettingsScreen() {
  const navigation = useNavigation<Nav>();
  const deviceName = useDeviceStore((state) => state.deviceName);
  const deviceType = useDeviceStore((state) => state.deviceType);
  const reset = useDeviceStore((state) => state.reset);
  const logout = useLogout();
  const [signOutVisible, setSignOutVisible] = useState(false);
  const [logoutVisible, setLogoutVisible] = useState(false);

  const rows: SettingRow[] = [
    { icon: "person-outline", label: "Profile", onPress: () => navigation.navigate("Profile") },
    { icon: "phone-portrait-outline", label: "My Devices", onPress: () => navigation.navigate("Main") },
    { icon: "information-circle-outline", label: "About RemotePay", onPress: () => navigation.navigate("About") },
    {
      icon: "log-out-outline",
      label: "Reset Device Setup",
      onPress: () => setSignOutVisible(true),
      danger: true,
    },
    {
      icon: "exit-outline",
      label: "Logout",
      onPress: () => setLogoutVisible(true),
      danger: true,
    },
  ];

  const handleSignOut = () => {
    reset();
    setSignOutVisible(false);
    toast.info("Device setup has been reset");
  };

  const handleLogout = async () => {
    await logout();
    setLogoutVisible(false);
    toast.info("You have been logged out");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.title1}>Settings</Text>

        <Card style={styles.profileCard}>
          <Avatar name={deviceName ?? "Device"} size={52} />
          <View style={styles.profileInfo}>
            <Text style={typography.headline}>{deviceName ?? "Unnamed Device"}</Text>
            <Text style={typography.footnote}>
              {deviceType === DeviceType.PRIMARY ? "Primary Device" : "Payment Device"}
            </Text>
          </View>
        </Card>

        <View style={styles.section}>
          {rows.map((row, index) => (
            <View
              key={row.label}
              style={[styles.row, index === rows.length - 1 && styles.rowLast]}
              onTouchEnd={row.onPress}
            >
              <View style={[styles.rowIcon, row.danger && styles.rowIconDanger]}>
                <Ionicons name={row.icon} size={18} color={row.danger ? colors.danger : colors.primary} />
              </View>
              <Text style={[typography.bodyMedium, styles.rowLabel, row.danger && { color: colors.danger }]}>
                {row.label}
              </Text>
              <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
            </View>
          ))}
        </View>
      </ScrollView>

      <ConfirmationModal
        visible={signOutVisible}
        title="Reset Device Setup?"
        message="You'll need to select a device type and register again."
        variant="danger"
        confirmLabel="Reset"
        onCancel={() => setSignOutVisible(false)}
        onConfirm={handleSignOut}
      />

      <ConfirmationModal
        visible={logoutVisible}
        title="Logout?"
        message="You'll need to sign in again to access your account."
        variant="danger"
        confirmLabel="Logout"
        onCancel={() => setLogoutVisible(false)}
        onConfirm={handleLogout}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
  profileInfo: {
    flex: 1,
  },
  section: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: spacing.md,
    gap: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  rowIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.primaryLight,
    alignItems: "center",
    justifyContent: "center",
  },
  rowIconDanger: {
    backgroundColor: colors.dangerLight,
  },
  rowLabel: {
    flex: 1,
  },
});
