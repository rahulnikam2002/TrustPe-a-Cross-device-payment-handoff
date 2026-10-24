import { sendPushNotificationDTO } from "../../dto/dto";

export interface IMobileNotificationService {
    sendPushNotification(dto: sendPushNotificationDTO): Promise<any>
}