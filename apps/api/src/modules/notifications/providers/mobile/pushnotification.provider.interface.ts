import { sendPushNotificationDTO } from "../../dto/dto";

export interface IPushNotificationProvider {
    sendPushNotification(dto: sendPushNotificationDTO): Promise<any>
}