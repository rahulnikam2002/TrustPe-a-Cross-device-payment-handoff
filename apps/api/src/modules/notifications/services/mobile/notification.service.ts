import { logger } from "../../../../config/logger";
import { sendPushNotificationDTO } from "../../dto/dto";
import { IPushNotificationProvider } from "../../providers/mobile/pushnotification.provider.interface";
import { IMobileNotificationService } from "./notification.service.interface";


export class MobilePushNotificationService implements IMobileNotificationService {
    constructor(
        private readonly pushNotificationProvider: IPushNotificationProvider
    ) { };

    async sendPushNotification(dto: sendPushNotificationDTO): Promise<any> {
        try {
            const token = dto.expoPushToken;
            if (!token) {
                logger.error("[NOTIFICATION SERVICE] - No push token found!")
                throw new Error("No push token found!")
            }

            logger.info("[NOTIFICATION SERVICE] - Attempting to invoke  Notification Provider Adapter")
            return await this.pushNotificationProvider.sendPushNotification(dto)
        } catch (error) {
            return error
        }
    }
}