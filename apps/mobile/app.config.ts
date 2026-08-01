import { ExpoConfig } from "expo/config";
import rootPkg from "../../package.json";
import { APPLICATION_CONFIG } from "@trustpe/constants"

const config: ExpoConfig = {
  name: APPLICATION_CONFIG.name,
  slug: APPLICATION_CONFIG.slug,
  version: rootPkg.version,
  sdkVersion: "54.0.0",
  scheme: APPLICATION_CONFIG.scheme,
  orientation: "portrait",
  icon: "./assets/icon.png",
  userInterfaceStyle: "light",
  ios: {
    supportsTablet: true,
    infoPlist: {
      NSCameraUsageDescription:
        "Camera is used to scan UPI QR codes.",
    },
  },
  android: {
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/android-icon-foreground.png",
      backgroundImage: "./assets/android-icon-background.png",
      monochromeImage: "./assets/android-icon-monochrome.png",
    },
    predictiveBackGestureEnabled: false,
    permissions: [
      "android.permission.CAMERA",
      "android.permission.RECEIVE_BOOT_COMPLETED",
      "android.permission.VIBRATE",
      "android.permission.POST_NOTIFICATIONS",
      "android.permission.RECORD_AUDIO",
    ],
    package: APPLICATION_CONFIG.package,
    googleServicesFile: "./google-services.json",
  },
  web: {
    favicon: "./assets/favicon.png",
  },
  plugins: [
    [
      "expo-notifications",
      {
        icon: "./assets/icon.png",
        color: "#1a73e8",
      },
    ],
    [
      "expo-camera",
      {
        cameraPermission:
          "Allow Remote Pay to access your camera to scan UPI QR codes.",
      },
    ],
  ],
  extra: {
    eas: {
      projectId: "8f40f676-4ec3-4c47-bcdb-69e2d7ec87cb",
    },
  },
  owner: "rahulnikam",
};

export default config;