import { ExpoPushMessage } from "expo-server-sdk";

export interface sendPushNotificationDTO {
    expoPushToken: string;
    amountPaise: number;
    paymentRequestId: string,
    merchantUpiId: string,
}