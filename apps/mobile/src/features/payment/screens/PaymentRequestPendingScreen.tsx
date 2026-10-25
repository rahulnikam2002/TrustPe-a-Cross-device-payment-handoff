import { useEffect, useState } from "react";
import { Image, Modal, ScrollView, StyleSheet, Text, View } from "react-native";
import { CommonActions, useNavigation, usePreventRemove, useRoute, type RouteProp } from "@react-navigation/native";
import type { NavigationProp } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";

import { PaymentProgressTracker } from "../../../shared/components/PaymentProgressTracker";
import { Spacer } from "../../../shared/components/Spacer";
import { MerchantInfoCard } from "../../../shared/components/MerchantnInfoCard";
import { ActionListItem } from "../../../shared/components/ActionListItem";
import { Button, Card } from "../../../shared/components";
import { iconColors, iconMapper } from "../../../shared/utils/iconMapper";
import { toast } from "../../../shared/store/toastStore";
import { colors, spacing, typography } from "../../../theme";
import type { IPaymentRequestPendingScreenData } from "../../../types";
import type { RootStackParamList } from "../../../navigation/types";

type PaymentRequestRouteParams = {
  paymentRequestDetails: IPaymentRequestPendingScreenData;
};

const getAdditionalActions = (data: IPaymentRequestPendingScreenData) => [
  {
    id: "amount",
    icon: iconMapper("Finance"),
    title: "Amount",
    iconColor: iconColors("Finance").color,
    backgroundColor: iconColors("Finance").backgroundColor,
    subtitle: `₹${data.amount ?? 0}`,
  },
  {
    id: "note",
    icon: iconMapper("Bills"),
    title: "Add Note",
    iconColor: iconColors("Courier").color,
    backgroundColor: iconColors("Courier").backgroundColor,
    subtitle: data.note || "No note added",
  },
  {
    id: "category",
    icon: iconMapper("Business"),
    title: "Payment Category",
    iconColor: iconColors("Business").color,
    backgroundColor: iconColors("Business").backgroundColor,
    subtitle: data.category || "Uncategorized",
  },
  {
    id: "request-id",
    icon: "copy-outline" as const,
    title: "Request ID",
    iconColor: iconColors("Healthcare").color,
    backgroundColor: iconColors("Healthcare").backgroundColor,
    subtitle: data.paymentRequestId || "Unavailable",
    customIcon: <Ionicons name="copy-outline" size={20} color={colors.primary} />,
    onPress: async () => {
      if (!data.paymentRequestId) {
        toast.error("Unable to copy the value");
        return;
      }

      try {
        await Clipboard.setStringAsync(data.paymentRequestId);
        toast.success("Payment Request ID Copied");
      } catch {
        toast.error("Failed to copy Request ID");
      }
    },
  },
];

export const PaymentRequestPendingScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const route = useRoute<RouteProp<PaymentRequestRouteParams, "paymentRequestDetails">>();

  const insets = useSafeAreaInsets();

  const [showBackWarning, setShowBackWarning] = useState(false);
  const [allowRemoval, setAllowRemoval] = useState(false);
  const [navigateHome, setNavigateHome] = useState(false);

  // Intercept hardware back and navigation attempts while this screen is active.
  usePreventRemove(!allowRemoval, () => {
    setShowBackWarning(true);
  });

  // Navigate only after the removal guard has been disabled.
  useEffect(() => {
    if (!navigateHome) return;

    let rootNavigation: any = navigation;

    while (rootNavigation.getParent?.()) {
      rootNavigation = rootNavigation.getParent();
    }

    const rootState = rootNavigation.getState();

    if (!rootState.routeNames.includes("Main")) {
      setAllowRemoval(false);
      setNavigateHome(false);
      return;
    }

    rootNavigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: "Main",
            params: {
              screen: "Home",
            },
          },
        ],
      }),
    );

    setNavigateHome(false);
  }, [navigateHome, navigation]);

  const handleTakeMeBack = () => {
    setShowBackWarning(false);
    setAllowRemoval(true);
    setNavigateHome(true);
  };

  const handleStayOnScreen = () => {
    setShowBackWarning(false);
  };

  const screenInfo = route.params;
  const additionalActions = getAdditionalActions(screenInfo);

  return (
    <View style={styles.container}>
      <View style={[styles.upperContainerBanner, { paddingTop: insets.top }]} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <Image
            source={require("../../../../assets/mobile/Digital_Payment_Illustration.png")}
            resizeMode="contain"
            style={styles.backgroundImage}
          />

          <View>
            <Text style={styles.title}>Payment Request Sent!</Text>

            <Text style={styles.caption}>
              Your request has been sent to the selected trusted payment device. Please wait for approval.
            </Text>
          </View>
        </View>

        <PaymentProgressTracker
          currentStep={3}
          steps={[
            { id: "request", title: "Request Sent" },
            { id: "approval", title: "Approval Pending" },
            { id: "complete", title: "Payment Complete" },
          ]}
        />

        <Spacer size={10} />

        <MerchantInfoCard merchantName={screenInfo.merchantName} upiId={screenInfo.merchantUpiId} verified={true} />

        <Spacer size={10} />

        <Card>
          {additionalActions.map((action) => (
            <ActionListItem
              key={action.id}
              icon={action.icon}
              title={action.title}
              subtitle={action.subtitle}
              iconBackgroundColor={action.backgroundColor}
              iconColor={action.iconColor}
              customIcon={action.customIcon}
              onPress={action.onPress}
            />
          ))}
        </Card>
      </ScrollView>

      <Modal
        visible={showBackWarning}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={handleStayOnScreen}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.warningIconContainer}>
              <Ionicons name="alert-circle-outline" size={32} color={colors.primary} />
            </View>

            <Text style={styles.modalTitle}>Leave payment request?</Text>

            <Text style={styles.modalDescription}>
              Your payment request is still awaiting approval. Are you sure you want to leave this screen?
            </Text>

            <Button title="Stay on this screen" fullWidth variant="primary" onPress={handleStayOnScreen} />

            <Spacer size={10} />

            <Button title="Take me back" fullWidth variant="ghost" onPress={handleTakeMeBack} />
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  upperContainerBanner: {
    flex: 0,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  imageContainer: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  backgroundImage: {
    width: 350,
    height: 200,
    alignSelf: "center",
  },
  title: {
    ...typography.title2,
    textAlign: "center",
  },
  caption: {
    ...typography.bodySmall,
    fontWeight: "400",
    textAlign: "center",
    alignSelf: "center",
    marginTop: spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: spacing.lg,
  },
  modalContainer: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: colors.background,
    borderRadius: 20,
    padding: spacing.xl,
    alignItems: "center",
  },
  warningIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary + "15",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.md,
  },
  modalTitle: {
    ...typography.body,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: spacing.sm,
  },
  modalDescription: {
    ...typography.caption,
    textAlign: "center",
    marginBottom: spacing.xl,
  },
});
