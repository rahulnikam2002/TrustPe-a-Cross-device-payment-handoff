
import type { sendPushNotificationDTO } from "../../dto/dto";
import { logger } from "../../../../config/logger";
import { IPushNotificationProvider } from "./pushnotification.provider.interface";
import { PushNotificationMessage } from "../../types";

export class PushNotificationProvider
    implements IPushNotificationProvider {
    constructor(
        private readonly pushClient: any,
    ) { }

    async sendPushNotification(
        dto: sendPushNotificationDTO,
    ): Promise<void> {
        const message: PushNotificationMessage = {
            to: dto.expoPushToken,
            title: "TrustPe Payment Request",
            body: `Requesting payment of ₹${(dto.amountPaise / 100).toFixed(2)}`,
            sound: "default",
            priority: "high",
            data: {
                paymentRequestId: dto.paymentRequestId,
                merchantUpiId: dto.merchantUpiId,
            },
        };

        logger.info(`[NOTIFICATION PROVIDER] - Notification msg is ready ${JSON.stringify(message)}`)

        const chunks = await this.pushClient.chunkPushNotifications([message]);
        logger.info(`[NOTIFICATION PROVIDER] - Notification chunks is ready ${JSON.stringify(chunks)}`)

        for (const chunk of chunks) {
            const tickets = await this.pushClient.sendPushNotificationsAsync(chunk);
            logger.info(`Expo Tickets: ${JSON.stringify(tickets)}`);
        }
    }
}
