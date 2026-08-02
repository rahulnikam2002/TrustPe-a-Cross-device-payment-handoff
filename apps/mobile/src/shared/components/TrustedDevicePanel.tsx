import { StyleSheet, Text, View } from "react-native";
import { TrustedDevice, TrustedDeviceOnlineStatus, TrustedDeviceType } from "../../types";
import { Card } from "./Card";
import { Ionicons } from "@expo/vector-icons";
import { colors, typography } from "../../theme";
import { formatDate } from "../utils/formatters";
import { Button } from "./Button";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../navigation/types";
import { pressableClickWithVibration } from "../utils/clicks";

const statusColorMap: Record<TrustedDeviceOnlineStatus, Record<string, string>> = {
  Offline: {
    backgroundColor: colors.dangerLight,
    iconColor: colors.danger,
    contianerBackgroundColor: colors.dangerBg,
    btnBg: colors.white,
  },
  Online: {
    backgroundColor: colors.successLight,
    iconColor: colors.success,
    contianerBackgroundColor: colors.successBg,
    btnBg: colors.white,
  },
};

type Nav = NativeStackNavigationProp<RootStackParamList>;

export const TrustedDevicePanel = ({ data }: { data: TrustedDevice[] }) => {
  const navigation = useNavigation<Nav>();

  const { status, deviceName, deviceType, lastSynced, manageHandlerScreen } = data[0];

  const iconColor = statusColorMap[status].iconColor;
  const backgroundColor = statusColorMap[status].backgroundColor;
  const containerBackgroundColor = statusColorMap[status].contianerBackgroundColor;

  const conatinerStyleSingleObj = {
    backgroundColor: containerBackgroundColor,
    ...styles.card,
  };

  return (
    <View>
      <Card style={conatinerStyleSingleObj} elevation="none">
        <View style={styles.cardContent}>
          <View
            style={[
              styles.iconContaier,
              {
                backgroundColor,
              },
            ]}
          >
            <Ionicons name={deviceType === "Android" ? "logo-android" : "logo-apple"} size={25} color={iconColor} />
          </View>
          <View>
            <Text style={styles.trustedDeviceText}>Trsuted Device</Text>
            <Text style={styles.deviceNameText}>{deviceName}</Text>
            <View style={styles.metaDataContainer}>
              <View style={styles.nestedMetaDataContainer}>
                <View style={[styles.dotBig, { backgroundColor: iconColor }]}></View>
                <Text style={[styles.statusText, { color: iconColor }]}>{status}</Text>
              </View>
              <View style={styles.nestedMetaDataContainer}>
                <View style={[styles.dotSmall, { backgroundColor: colors.textSecondary }]}></View>
                <Text style={styles.lastSyncedText}>Last Synced: {formatDate(lastSynced, false)}</Text>
              </View>
            </View>
          </View>
        </View>
        <View>
          <Button
            title="Manage"
            onPress={() => pressableClickWithVibration(() => navigation.navigate(manageHandlerScreen as any))}
            size="sm"
            style={{ backgroundColor: statusColorMap[status].btnBg, borderColor: colors.white }}
            textColor={status === "Online" ? colors.success : colors.danger}
            // fullWidth={false}
            elevation={1}
            variant="primary"
          />
        </View>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {},
  iconContaier: {
    width: 40,
    height: 40,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  dotBig: {
    width: 6,
    height: 6,
    borderRadius: 10,
  },
  dotSmall: {
    width: 4,
    height: 4,
    borderRadius: 10,
  },
  cardContent: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // backgroundColor: colors.successBg,
  },
  trustedDeviceText: {
    ...typography.caption,
    fontWeight: "600",
  },
  deviceNameText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: "600",
  },
  statusText: {
    ...typography.caption,
    fontWeight: "600",
  },
  lastSyncedText: {
    ...typography.caption,
  },
  metaDataContainer: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  nestedMetaDataContainer: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
});
