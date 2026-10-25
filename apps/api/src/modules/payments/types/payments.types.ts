import { categoryOfPayment, PaymentStatus } from "@trustpe/types";

export interface IPaymentRequest {
    _id?: string,
    primaryDeviceId: string;
    trustedDeviceId: string;
    userId: string;
    merchantName: string;
    merchantUpiId: string;
    amountPaise: number;
    currency: string;
    category: categoryOfPayment;
    note: string;
    status: PaymentStatus
}
