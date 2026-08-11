import { StyleSheet, Text, View } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { colors, radius, spacing, typography } from "../../../theme";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../../../shared/components";
import { useState } from "react";

export const ScanToPair = () => {
  const [permission, requestPermission] = useCameraPermissions();
  const [torchEnabled, setTorchEnabled] = useState(false);

  if (!permission) {
    return <View style={styles.scene} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <View style={styles.permissionIconContainer}>
          <Ionicons name="camera-outline" size={34} color={colors.white} />
        </View>

        <Text style={[typography.title3, styles.permissionTitle]}>Camera access needed</Text>

        <Text style={[typography.body, styles.permissionText]}>
          RemotePay needs camera access to scan the QR code displayed on your Primary device.
        </Text>

        <Button title="Grant Permission" onPress={requestPermission} style={styles.permissionButton} />
      </View>
    );
  }

  return (
    <View style={styles.scene}>
      <View style={styles.cameraWrapper}>
        <CameraView
          style={StyleSheet.absoluteFill}
          facing="back"
          enableTorch={torchEnabled}
          barcodeScannerSettings={{
            barcodeTypes: ["qr"],
          }}
          // onBarcodeScanned={handleBarCodeScanned}
        />

        {/* Dark overlay */}
        <View style={styles.darkOverlay} pointerEvents="none" />

        {/* Scanner */}
        <View style={styles.scannerContainer} pointerEvents="none">
          <View style={styles.scannerFrame}>
            {/* Top left */}
            <View style={[styles.corner, styles.topLeft]} />

            {/* Top right */}
            <View style={[styles.corner, styles.topRight]} />

            {/* Bottom left */}
            <View style={[styles.corner, styles.bottomLeft]} />

            {/* Bottom right */}
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  scene: {
    flex: 1,
    minHeight: 250,
  },

  /*
   * Camera
   */

  cameraWrapper: {
    flex: 1,
    marginTop: spacing.md,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.black,
  },

  /*
   * Permission
   */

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

  /*
   * Camera overlay
   */

  darkOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.18)",
  },

  scannerContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },

  scannerFrame: {
    width: 200,
    height: 200,
    position: "relative",
  },

  corner: {
    position: "absolute",
    width: 42,
    height: 42,
  },

  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 18,
    borderColor: "#4285F4",
  },

  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 18,
    borderColor: "#EA4335",
  },

  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 18,
    borderColor: "#FBBC04",
  },

  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 18,
    borderColor: "#34A853",
  },

  /*
   * Scanner instruction
   */

  scannerInstructionContainer: {
    position: "absolute",
    top: "50%",
    marginTop: 135,
    left: spacing.lg,
    right: spacing.lg,
    alignItems: "center",
  },

  scannerInstruction: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
    backgroundColor: "rgba(0,0,0,0.55)",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.full,
  },
});
