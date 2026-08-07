import * as Notifications from "expo-notifications";
import * as Device from "expo-device";

import Constants from "expo-constants";

const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

export const getPushNotificationToken = async (): Promise<string | null> => {
    if (!Device.isDevice) {
        console.log("Push notification token is only available on physical devices.");
        return null;
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== "granted") {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
    }

    if (finalStatus !== "granted") {
        console.log("Failed to get push notification token.");
        return null;
    }

    const tokenData = await Notifications.getExpoPushTokenAsync({
        projectId: projectId
    })

    return tokenData.data

}