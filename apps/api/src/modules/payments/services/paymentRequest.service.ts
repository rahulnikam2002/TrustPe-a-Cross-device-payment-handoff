import { PaymentStatus } from "@trustpe/types";
import { logger } from "../../../config/logger";
import { NotFoundError, BadRequestError } from "../../../errors";
import { IDeviceService } from "../../device/services";
import { notificationContainer } from "../../notifications/container/notification.container";
import { IPairingDeviceService } from "../../pairing/services";
import { DeviceType } from "../../pairing/types/pairing.types";
import { SendPaymentRequestDto, SendPaymentRequestResponseDto } from "../dto/paymentRequest.dto";
import { IPaymentRequestRepository } from "../repositories";
import { IPaymentRequestService } from "./paymentRequest.service.interface";

export class PaymentRequestService implements IPaymentRequestService {
    constructor(
        private readonly paymentRequestRepository: IPaymentRequestRepository,
        private readonly deviceService: IDeviceService,
        private readonly devicePairService: IPairingDeviceService
    ) { }

    async sendPaymentRequest(dto: SendPaymentRequestDto): Promise<SendPaymentRequestResponseDto> {
        logger.info("[PAYMENT SERVICE] - Checking if trusted device has push token?")
        const deviceDetails = await this.deviceService.findByDeviceId(dto.trustedDeviceId);
        if (deviceDetails?.deviceType !== DeviceType.PAYMENT) {
            logger.error("[PAYMENT SERVICE] - This is not a trusted device!")
            throw new BadRequestError("Not a trusted device!")
        }
        if (deviceDetails.pairedDeviceId !== dto.primaryDeviceId) {
            logger.error("[PAYMENT SERVICE] - Unpaired device found!")
            throw new BadRequestError(`Unpaired device found!`)
        }
        if (!deviceDetails?.pushToken) {
            logger.error("[PAYMENT SERVICE] - Push Token for the device not found!")
            throw new BadRequestError(`Push Token for the device not found!`)
        }
        logger.info("[PAYMENT SERVICE] - Push token found!")


        logger.info("[PAYMENT SERVICE] - Registering payment request to databse");
        const paymentRequest = await this.paymentRequestRepository.sendPaymentRequest(dto, PaymentStatus.PENDING);
        if (!paymentRequest || !paymentRequest._id) {
            logger.error("[PAYMENT SERVICE] - Unable to create Payment Request in Database")
            throw new Error("Unable to create Payment Request in Databases")
        }
        logger.info(`[PAYMENT SERVICE] - ${JSON.stringify(paymentRequest)}`)


        await notificationContainer.mobilePushNotificationService.sendPushNotification({
            expoPushToken: deviceDetails?.pushToken,
            amountPaise: dto.amountPaise,
            paymentRequestId: "string",
            merchantUpiId: dto.merchantUpiId,
        })
        return {
            success: true,
            paymentRequestId: paymentRequest._id
        }
    }
}