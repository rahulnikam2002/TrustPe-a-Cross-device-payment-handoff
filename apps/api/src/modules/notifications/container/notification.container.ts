import Expo from "expo-server-sdk";
import { PushNotificationProvider } from "../providers/mobile/pushNotification.provider";
import { IMobileNotificationService } from "../services/mobile/notification.service.interface";
import { MobilePushNotificationService } from "../services/mobile/notification.service";



// Infrastructure
const pushNotificationClient = new Expo();

// Provider
const pushNotificationProvider = new PushNotificationProvider(
    pushNotificationClient,
);

// Service
const mobilePushNotificationService: IMobileNotificationService =
    new MobilePushNotificationService(pushNotificationProvider);

export const notificationContainer = {
    mobilePushNotificationService,
};