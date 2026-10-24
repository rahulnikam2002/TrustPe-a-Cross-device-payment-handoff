import React, { useCallback, useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import * as ImagePicker from "expo-image-picker";

import { ScannerOverlay } from "../components/ScannerOverlay";
import { pressableClickWithVibration } from "../../../shared/utils/clicks";
import { colors, radius, spacing, typography } from "../../../theme";
import { Button } from "../../../shared/components";
import { Spacer } from "../../../shared/components/Spacer";
import { DividerWithText } from "../../../shared/components/DividerWithText";
import { parseUpiUri } from "../../../shared/utils/upiParser";
import { toast } from "../../../shared/store/toastStore";

export const PaymentScanner = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  const [flashEnabled, setFlashEnabled] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  // Reset scanner whenever this screen becomes active again.
  useFocusEffect(
    useCallback(() => {
      setScanned(false);
      setFlashEnabled(false);

      return () => {
        // Prevent scanning while navigating away.
        setScanned(true);
      };
    }, []),
  );

  const handleFlashToggle = () => {
    pressableClickWithVibration(() => {
      setFlashEnabled((previous) => !previous);
    });
  };

  const pickImage = async () => {
    try {
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permissionResult.granted) {
        Alert.alert("Permission required", "Permission to access the media library is required.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 1,
      });

      if (result.canceled) return;

      // Note: selecting an image only picks it.
      // QR extraction from gallery images needs separate processing.
      const selectedImage = result.assets[0];

      if (selectedImage) {
        toast.info?.("Image selected. QR image processing is not implemented yet.");
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert("Error", "Unable to open your photo gallery.");
    }
  };

  const handleResetScreen = () => {
    setFlashEnabled(false);
    setScanned(false);
  };

  const handleBarCodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;

    // Lock scanning immediately to prevent duplicate events.
    setScanned(true);

    const parsed = parseUpiUri(data);

    if (!parsed) {
      toast.error("This does not look like a UPI QR code.");

      // Allow scanning again if the QR code is invalid.
      setTimeout(() => {
        setScanned(false);
      }, 1200);

      return;
    }

    navigation.navigate("PaymentDetails", {
      upiData: parsed,
    });
  };

  const handleBackHandler = () => {
    handleResetScreen();
    navigation.goBack();
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <View style={styles.permissionIconContainer}>
          <Ionicons name="camera-outline" size={34} color={colors.white} />
        </View>

        <Text style={[typography.title3, styles.permissionTitle]}>Camera access needed</Text>

        <Text style={[typography.body, styles.permissionText]}>
          TrustPe needs camera access to scan the QR code displayed on your Primary device.
        </Text>

        <Button title="Grant Permission" onPress={requestPermission} style={styles.permissionButton} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        enableTorch={flashEnabled}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
      />

      <ScannerOverlay />

      {/* Header */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top,
          },
        ]}
      >
        <TouchableOpacity activeOpacity={0.7} onPress={() => pressableClickWithVibration(handleBackHandler)}>
          <Ionicons name="chevron-back" size={30} color={colors.white} />
        </TouchableOpacity>

        <View style={styles.headerInner}>
          <TouchableOpacity activeOpacity={0.7} onPress={handleFlashToggle}>
            <Ionicons name={flashEnabled ? "flashlight" : "flashlight-outline"} size={25} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Glass Container */}
      <View style={styles.bottomContainer}>
        <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />

        <View style={styles.bottomContent}>
          <TouchableOpacity
            style={styles.enterUpiCode}
            onPress={() => pressableClickWithVibration(() => navigation.navigate("EnterUPIID"))}
          >
            <View style={styles.bottomContainerLeft}>
              <View style={styles.uploadQRImgContainer}>
                <Ionicons name="at-outline" color={colors.textTertiary} size={25} />
              </View>

              <View>
                <Text
                  style={{
                    ...typography.bodySmall,
                    color: colors.white,
                    fontWeight: "600",
                  }}
                >
                  Enter UPI ID instead
                </Text>

                <Text style={{ ...typography.caption }}>You can enter UPI ID to send request</Text>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={25} color={colors.white} />
          </TouchableOpacity>

          <Spacer size={5} />

          <DividerWithText text="OR" />

          <Spacer size={10} />

          <TouchableOpacity style={styles.uploadQR} onPress={() => pressableClickWithVibration(pickImage)}>
            <View style={styles.bottomContainerLeft}>
              <View style={styles.uploadQRImgContainer}>
                <Ionicons name="image-outline" color={colors.textTertiary} size={20} />
              </View>

              <View>
                <Text
                  style={{
                    ...typography.bodySmall,
                    color: colors.white,
                    fontWeight: "600",
                  }}
                >
                  Upload from Gallery
                </Text>

                <Text style={{ ...typography.caption }}>Select QR code image from your phone</Text>
              </View>
            </View>

            <Ionicons name="chevron-forward" size={25} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  header: {
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  headerInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  bottomContainer: {
    position: "absolute",
    bottom: 16,
    width: "90%",
    alignSelf: "center",
    borderRadius: 20,
    overflow: "hidden",
  },

  bottomContent: {
    paddingHorizontal: 20,
    paddingVertical: 14,
  },

  uploadQR: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 10,
  },

  enterUpiCode: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  uploadQRImgContainer: {
    width: 30,
    height: 30,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.01)",
    borderRadius: 6,
  },

  permissionContainer: {
    flex: 1,
    minHeight: 400,
    backgroundColor: colors.textPrimary,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.xl,
  },

  permissionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
  },

  permissionTitle: {
    color: colors.white,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },

  permissionText: {
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
    marginBottom: spacing.lg,
  },

  permissionButton: {
    minWidth: 200,
  },

  bottomContainerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
});
