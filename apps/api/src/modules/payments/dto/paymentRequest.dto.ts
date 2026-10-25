import { categoryOfPayment } from "@trustpe/types";

export interface SendPaymentRequestDto {
    trustedDeviceId: string,
    primaryDeviceId: string,
    userId: string,
    merchantName?: string,
    merchantUpiId: string,
    amountPaise: number,
    note: string,
    category: categoryOfPayment
}

export interface SendPaymentRequestResponseDto {
    success: boolean,
    paymentRequestId: string
}