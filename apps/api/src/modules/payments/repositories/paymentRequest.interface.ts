import { PaymentStatus } from "@trustpe/types";
import { SendPaymentRequestDto, SendPaymentRequestResponseDto } from "../dto/paymentRequest.dto";
import { IPaymentRequest } from "../types/payments.types";

export interface IPaymentRequestRepository {
    sendPaymentRequest(dto: SendPaymentRequestDto, status: PaymentStatus): Promise<IPaymentRequest | null>
}