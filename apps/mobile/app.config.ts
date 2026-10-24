import { ExpoConfig } from "expo/config";
import rootPkg from "../../package.json";
import { APPLICATION_CONFIG } from "@trustpe/constants"

const config: ExpoConfig = {
  name: APPLICATION_CONFIG.name,
  slug: APPLICATION_CONFIG.slug,
  version: rootPkg.version,
  scheme: APPLICATION_CONFIG.scheme,
  orientation: "portrait",
  icon: "./assets/TrustPe_App_Icon.png",
  userInterfaceStyle: "light",
  ios: {
    supportsTablet: true,
    bundleIdentifier: APPLICATION_CONFIG.bundleIdentifier,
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
    googleServicesFile: process.env.GOOGLE_SERVICES_JSON ?? "./google-services.json",
  },
  web: {
    favicon: "./assets/favicon.png",
  },
  plugins: [
    [
      "expo-notifications",
      {
        icon: "./assets/TrustPe_App_Icon.png",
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
    "@react-native-google-signin/google-signin",
    "expo-secure-store",
    "expo-sharing",
    "expo-font",
    "expo-splash-screen",
    "expo-status-bar",
    [
      "expo-image-picker",
      {
        "photosPermission": "The app accesses your photos to let you share them with your friends.",
        "colors": {
          "cropToolbarColor": "#000000"
        },
        "dark": {
          "colors": {
            "cropToolbarColor": "#000000"
          }
        }
      }
    ]
  ],
  extra: {
    eas: {
      projectId: "cd1cc0fb-3b71-41ca-9770-10f95a94bd4f",
    },
  },
  owner: "rahulnikam",
};

export default config;