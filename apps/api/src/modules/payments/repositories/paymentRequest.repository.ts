import { Model } from "mongoose";
import { IPaymentRequestRepository } from "./paymentRequest.interface";
import { IPaymentRequest } from "../types/payments.types";
import { SendPaymentRequestDto, SendPaymentRequestResponseDto } from "../dto/paymentRequest.dto";
import { PaymentStatus } from "@trustpe/types";

export class PaymentRequestRepository implements IPaymentRequestRepository {
    constructor(
        private readonly paymentRequestModal: Model<IPaymentRequest>
    ) { }

    async sendPaymentRequest(dto: SendPaymentRequestDto, status: PaymentStatus): Promise<IPaymentRequest | null> {
        return (await this.paymentRequestModal.create({ ...dto, status: status })).toObject()
    }
} 